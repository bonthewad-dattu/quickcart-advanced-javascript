"use strict";

class Product {
  constructor(id, name, price, qty) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.qty = qty;
  }

  getProductDetails() {
    return `${this.name} - ${this.price * this.qty}`;
  }
}

const products = [
  new Product(1, "Laptop", 50000, 1),
  new Product(2, "Mouse", 1000, 2),
  new Product(3, "Monitor", 15000, 1),
  new Product(4, "Keyboard", 2000, 1),
];

const productTotals = products.map((product) => ({
  name: product.name,
  total: product.price * product.qty,
}));

const expensiveProducts = products.filter(
  (product) => product.price * product.qty > 5000,
);

const orderTotal = products.reduce(
  (total, product) => total + product.price * product.qty,
  0,
);

const uniqueProductIds = new Set(products.map(({ id }) => id));

const inventory = new Map(
  products.map((product) => [
    product.id,
    { name: product.name, quantity: product.qty },
  ]),
);

const orderConfig = Object.freeze({
  customer: "Rahul",
  currency: "INR",
  status: "Processing...",
});

const order = {
  customer: orderConfig.customer,
  products: productTotals,
  total: orderTotal,
  uniqueProductCount: uniqueProductIds.size,
  inventory: [...inventory.entries()],
};

const serializedOrder = JSON.stringify(order);

async function confirmOrder() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return "Confirmed Successfully!";
  } catch (error) {
    throw new Error(`Order confirmation failed: ${error.message}`);
  }
}

async function runQuickCart() {
  console.log("====== QUICKCART ORDER SUMMARY ======");
  console.log(`Customer: ${orderConfig.customer}`);
  console.log("\nProducts:");
  products.forEach((product) => console.log(product.getProductDetails()));

  console.log(`\nTotal Order Amount: ${orderTotal}`);
  console.log(`Unique Products: ${uniqueProductIds.size}`);
  console.log(`Order Status: ${orderConfig.status}`);
  console.log(`Serialized Order: ${serializedOrder}`);

  try {
    const status = await confirmOrder();
    console.log(`Order Status: ${status}`);
  } catch (error) {
    console.error(error.message);
  }

  console.log("\n=====================================");
  console.log(
    `Thank you ${orderConfig.customer}! Your ${uniqueProductIds.size} products cost ${orderTotal}.`,
  );
  console.log("Expensive products:", expensiveProducts.map(({ name }) => name));
}

runQuickCart();

