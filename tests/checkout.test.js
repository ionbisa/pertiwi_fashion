const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const source = require("node:fs").readFileSync("script.js", "utf8");

for (const mode of ["cart","detail"]) {
  test("Checkout WhatsApp tanpa API dari " + mode, () => {
    const fields = {
      productDetailContent: {querySelector: () => ({})}, paymentContent: {}, customerFullName: {value:"Siti"},
      checkoutPhone:{value:"081234567890"}, customerAddress:{value:"Cirebon 45611"},
      checkoutVariant:{value:"Biru XL"}, checkoutMethod:{value:"QRIS"}
    };
    let url;
    const context = vm.createContext({
      document:{getElementById:id=>fields[id]},
      window:{open:link=>url=new URL(link)}
    });
    vm.runInContext(source.slice(0,source.indexOf("function addToCart("))+
      `checkoutMode="${mode}";selectDetailProduct(products[0]);setDetailSize("Big Size");detailQty=2;
       cart=[{...detailProduct,variant:detailSize,qty:2}];renderOrderSummaryModal();`, context);
    assert.match(fields.paymentContent.innerHTML,/Hubungi Admin Pertiwi Fashion/);
    assert.match(fields.paymentContent.innerHTML, /Ukuran: Big Size/);
    assert.match(fields.paymentContent.innerHTML, /<output id="checkoutSizes"><span><b>Big Size<\/b> × 2/);
    context.sendOrderToWhatsApp();
    assert.equal(url.origin+url.pathname,"https://wa.me/628211018885");
    const message=url.searchParams.get("text");
    assert.match(message, /Ukuran: Big Size/);
    assert.match(message, /Harga: Rp\s*185\.000/);
    assert.match(message, /Subtotal tanpa ongkir: Rp\s*370\.000/);
    for(const part of ["Admin Pertiwi Fashion","Cirebon 45611","900 gram","Biru XL","ongkir","total pembayaran"]) assert.ok(message.includes(part));
    context.sendOrderToWhatsApp(true);
    assert.match(url.searchParams.get("text"),/QRIS/);
    if (mode === "cart") {
      vm.runInContext(`cart = Object.keys(categoryPrices).map(category =>
        ({...products.find(p => p.category === category), qty: 1}));
        renderOrderSummaryModal();`, context);
      context.sendOrderToWhatsApp();
      const mixed = url.searchParams.get("text");
      assert.match(mixed, /Harga: Rp\s*285\.000/);
      assert.match(mixed, /Harga: Rp\s*190\.000/);
      assert.match(mixed, /Subtotal tanpa ongkir: Rp\s*845\.000/);
    }
  });
}

test("Harga kategori dan subtotal keranjang campuran", () => {
  const fields = {};
  const context = vm.createContext({
    document:{getElementById:id=>fields[id]??={}}
  });
  vm.runInContext(source.slice(0,source.indexOf('document.getElementById("contactForm")?.addEventListener'))+
    'renderCategoryPrices();cart=products.filter(p=>p.category==="Pajamas").map(p=>({...p,qty:1}));renderCart();',context);
  assert.match(fields.categoryPrices.innerHTML,/One Set<\/span><strong>Rp\s*185\.000/);
  assert.match(fields.categoryPrices.innerHTML,/Gamis<\/span><strong>Rp\s*190\.000/);
  assert.match(fields.cartSubtotal.textContent,/1\.480\.000/);
  vm.runInContext('cart.push({...products.find(p=>p.category==="Mukenah"),qty:1});renderCart()',context);
  assert.match(fields.cartSubtotal.textContent,/1\.765\.000/);
});

test("Foto, kategori, pencarian motif, dan berat koleksi", () => {
  const fields = {};
  const context = vm.createContext({
    document: {getElementById: id => fields[id] ??= {}, querySelectorAll: () => []}
  });
  const run = code => vm.runInContext(code, context);
  run(source.slice(0, source.indexOf("function addToCart(")));
  const products = run("products");
  const displayed = [];
  for (let page = 1; page <= Math.ceil(products.length / run("productsPerPage")); page++) {
    run(`productPage = ${page}; renderProducts()`);
    for (const match of fields.productList.innerHTML.matchAll(/class="product-category">([^<]+)/g)) {
      displayed.push(match[1]);
    }
  }
  assert.deepEqual(displayed, [
    ...Array(8).fill("Pajamas"), ...Array(5).fill("One Set"),
    ...Array(2).fill("Gamis"), ...Array(5).fill("Mukenah")
  ]);
  assert.equal(new Set(products.map(p => p.id)).size, 20);
  assert.equal(new Set(products.map(p => p.cardImage)).size, 20);
  for (const p of products) assert.ok(require("node:fs").existsSync(p.cardImage));
  for (const [category, count] of Object.entries({Pajamas:8, "One Set":5, Gamis:2, Mukenah:5})) {
    run(`productCategoryFilter = "${category}"; renderProducts()`);
    assert.equal(fields.productList.innerHTML.match(/<article/g).length, count);
  }
  run('productCategoryFilter = ""; productSearchQuery = "azalea serut"; renderProducts()');
  assert.match(fields.productList.innerHTML, /Azalea_Serut_1.png/);
  assert.doesNotMatch(fields.productList.innerHTML, /Lurus/);
  assert.equal(run('packageWeight([{category:"Gamis",qty:1}])'), "Konfirmasi admin");
});

test("Galeri hanya memuat foto model yang dipilih dan menjaga jumlah pesanan", () => {
  const image = {};
  const content = {querySelector: () => image, querySelectorAll: () => []};
  const context = vm.createContext({document: {getElementById: () => content, querySelector: () => content}});
  const run = code => vm.runInContext(code, context);
  run(source.slice(0, source.indexOf("function addToCart(")));
  for (const product of run("products")) {
    run(`selectDetailProduct(products.find(p => p.id === ${product.id})); detailQty = 3`);
    const dir = require("node:path").dirname(product.cardImage);
    assert.equal(product.gallery.length, require("node:fs").readdirSync(dir).filter(f => f.endsWith(".png")).length);
    assert.equal(content.innerHTML.includes("slide-controls"), product.gallery.length > 1);
    product.gallery.forEach((file, i) => {
      assert.equal(require("node:path").dirname(file), dir);
      assert.ok(file.endsWith(`_${i+1}.png`));
      assert.equal(run("detailImage"), file);
      run("moveSlide(1)");
    });
    assert.equal(run("detailImage"), product.cardImage);
    run("moveSlide(-1)");
    assert.equal(run("detailImage"), product.gallery.at(-1));
    assert.equal(run("getCheckoutSummary().items[0].id"), product.id);
    assert.equal(run("detailQty"), 3);
  }
});

test("Ukuran detail, checkout, dan jumlah keranjang terpisah per ukuran", () => {
  const fields = {};
  const context = vm.createContext({
    document: {getElementById: id => fields[id] ??= {querySelector: () => ({})}}
  });
  const run = code => vm.runInContext(code, context);
  run(source.slice(0, source.indexOf("function clearCart(")));
  for (const category of ["Pajamas", "One Set", "Gamis", "Mukenah"]) {
    run(`selectDetailProduct(products.find(p => p.category === "${category}"))`);
    const html = fields.productDetailContent.innerHTML;
    assert.match(html, /All Size/);
    assert.equal(html.includes("Big Size"), category !== "Mukenah");
    run('setDetailSize("Big Size")');
    assert.equal(run("getCheckoutSummary().items[0].variant"), category === "Mukenah" ? "All Size" : "Big Size");
  }
  run('selectDetailProduct(products[0]);addDetailToCart();setDetailSize("Big Size");addDetailToCart();increaseQty(1);decreaseQty(0)');
  assert.equal(run("cart.length"), 1);
  assert.equal(run("cart[0].variant"), "Big Size");
  assert.equal(run("cart[0].qty"), 2);
});
