"use strict";

const cart = [
  { id: 101, name: "Laptop", price: 50000, qty: 1, category: "Electronics" },
  { id: 102, name: "Mouse", price: 800, qty: 2, category: "Accessories" },
  { id: 103, name: "Keyboard", price: 1500, qty: 1, category: "Accessories" },
  { id: 104, name: "Monitor", price: 12000, qty: 1, category: "Electronics" },
  { id: 105, name: "Headphones", price: 2500, qty: 2, category: "Accessories" },
];

console.log("=== Cart array methods ===");

const itemTotals = cart.map(({ name, price, qty }) => ({
  name,
  total: price * qty,
}));
console.log("Names with item totals:", itemTotals);

const productsAbove2000 = cart.filter(
  ({ price, qty }) => price * qty > 2000,
);
console.log("Products above 2000:", productsAbove2000);

const cartTotal = cart.reduce(
  (total, { price, qty }) => total + price * qty,
  0,
);
console.log("Total cart value:", cartTotal);

cart.forEach(({ name, category, qty }) => {
  console.log(`${name} | ${category} | Quantity: ${qty}`);
});

const electronicsTotal = cart
  .filter(({ category }) => category === "Electronics")
  .reduce((total, { price, qty }) => total + price * qty, 0);
console.log("Electronics total:", electronicsTotal);

console.log("\n=== Map inventory ===");
const inventory = new Map([
  [101, { name: "Laptop", quantity: 5 }],
  [102, { name: "Mouse", quantity: 20 }],
  [103, { name: "Keyboard", quantity: 12 }],
]);

console.log("Laptop inventory:", inventory.get(101));
inventory.set(101, { ...inventory.get(101), quantity: 3 });
inventory.delete(103);
inventory.forEach((details, productId) => {
  console.log(productId, details);
});

console.log("\n=== Set duplicate emails ===");
const emails = [
  "rahul@gmail.com",
  "priya@gmail.com",
  "rahul@gmail.com",
  "arjun@gmail.com",
  "priya@gmail.com",
];
const uniqueEmails = [...new Set(emails)];
console.log(uniqueEmails);

console.log("\n=== freeze and seal ===");
const frozenProduct = Object.freeze({
  name: "Laptop",
  price: 50000,
  stock: 20,
});
const sealedProduct = Object.seal({
  name: "Laptop",
  price: 50000,
  stock: 20,
});

const attemptFrozenChange = () => {
  try {
    frozenProduct.price = 45000;
  } catch (error) {
    return `${error.name}: price could not change`;
  }
  return "Price changed";
};

const attemptFrozenAdd = () => {
  try {
    frozenProduct.offer = "10%";
  } catch (error) {
    return `${error.name}: property could not be added`;
  }
  return "Property added";
};

const attemptFrozenDelete = () => {
  try {
    delete frozenProduct.stock;
  } catch (error) {
    return `${error.name}: property could not be deleted`;
  }
  return "Property deleted";
};

console.log("Frozen price:", attemptFrozenChange());
console.log("Frozen add:", attemptFrozenAdd());
console.log("Frozen delete:", attemptFrozenDelete());
console.log("Frozen result:", frozenProduct);

sealedProduct.price = 45000;
console.log("Sealed price change succeeded:", sealedProduct.price);

let sealedAddSucceeded = true;
try {
  sealedProduct.offer = "10%";
} catch {
  sealedAddSucceeded = false;
}
console.log("Sealed add succeeded:", sealedAddSucceeded);

let sealedDeleteSucceeded = true;
try {
  delete sealedProduct.stock;
} catch {
  sealedDeleteSucceeded = false;
}
console.log("Sealed delete succeeded:", sealedDeleteSucceeded);
console.log("Sealed result:", sealedProduct);

