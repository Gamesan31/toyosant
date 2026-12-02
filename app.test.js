const assert = require("node:assert/strict");
const {
  PRODUCTS,
  calculateCasheaPlan,
  filterProducts,
  buildWhatsAppUrl,
  buildQuoteWhatsAppUrl
} = require("./app.js");

// 1. Catálogo mínimo de 8 productos reales
assert.ok(PRODUCTS.length >= 8, "Debe haber al menos 8 productos");

// 2. Lógica Cashea < $25 vs >= $25 y niveles 1-6
const underMin = calculateCasheaPlan(19.00, 1);
assert.equal(underMin.eligible, false);
assert.equal(underMin.missing, 6.00);

const atMin = calculateCasheaPlan(25.00, 1);
assert.equal(atMin.eligible, true);
assert.equal(atMin.downPayment, 12.50);
assert.equal(atMin.installment, 4.17);

const level6 = calculateCasheaPlan(30.00, 6);
assert.equal(level6.eligible, true);
assert.equal(level6.downPayment, 0.00);
assert.equal(level6.installment, 10.00);

// 3. Filtro "Tu Garaje" por marca, modelo, categoría y código OEM
const byOem = filterProducts(PRODUCTS, { query: "90919-01164" });
assert.equal(byOem.length, 1);
assert.equal(byOem[0].id, "bujias-denso-pack4");

const byChevroletAveo = filterProducts(PRODUCTS, { brand: "Chevrolet", model: "Aveo Speed", category: "Frenos" });
assert.equal(byChevroletAveo.length, 2);

// 4. Enlace dinámico de WhatsApp
const waUrl = buildWhatsAppUrl(
  [{ ...PRODUCTS[0], qty: 1 }, { ...PRODUCTS[4], qty: 1 }],
  { paymentMethod: "Cashea", levelId: 2 }
);
assert.ok(waUrl.startsWith("https://wa.me/584127456209?text="));
const decoded = decodeURIComponent(waUrl.split("text=")[1]);
assert.ok(decoded.includes("90919-01164"));
assert.ok(decoded.includes("90915-YZZF2"));
assert.ok(decoded.includes("Subtotal: $27.00"));
assert.ok(decoded.includes("Nivel 2 (40% inicial)"));
assert.ok(decoded.includes("Inicial hoy: $10.80"));

// 5. Enlace dinámico "Cotiza con Nosotros" a WhatsApp
const quoteUrl = buildQuoteWhatsAppUrl({
  query: "Bomba de agua Corolla 2012",
  brand: "Toyota",
  model: "Corolla",
  category: "all"
});
assert.ok(quoteUrl.startsWith("https://wa.me/584127456209?text="));
const decodedQuote = decodeURIComponent(quoteUrl.split("text=")[1]);
assert.ok(decodedQuote.includes("¡Hola TOYOSANT!"));
assert.ok(decodedQuote.includes("Bomba de agua Corolla 2012"));
assert.ok(decodedQuote.includes("Vehículo: Toyota Corolla"));

console.log("ALL TOYOSANT SELF-CHECKS PASSED");
