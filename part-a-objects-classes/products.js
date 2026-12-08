function Product(productName, price, category) {
  this.productName = productName;
  this.price = price;
  this.category = category;
}

Product.prototype.displayProduct = function () {
  return `${this.productName} | ${this.price} | ${this.category}`;
};

const prototypeLaptop = new Product("Laptop", 50000, "Electronics");
const prototypeMouse = new Product("Mouse", 800, "Accessories");
const prototypeKeyboard = new Product("Keyboard", 1500, "Accessories");

console.log("=== Prototype-based products ===");
console.log(prototypeLaptop.displayProduct());
console.log(prototypeMouse.displayProduct());
console.log(prototypeKeyboard.displayProduct());

class QuickCartProduct {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getProductDetails() {
    return `${this.name}: ${this.price}`;
  }
}

class ElectronicProduct extends QuickCartProduct {
  constructor(name, price, warrantyYears) {
    super(name, price);
    this.warrantyYears = warrantyYears;
  }

  getWarrantyDetails() {
    return `${this.warrantyYears} year warranty`;
  }
}

class ClothingProduct extends QuickCartProduct {
  constructor(name, price, size) {
    super(name, price);
    this.size = size;
  }

  getSizeDetails() {
    return `Size: ${this.size}`;
  }
}

const laptop = new ElectronicProduct("Laptop", 50000, 2);
const shirt = new ClothingProduct("T-Shirt", 800, "L");

console.log("\n=== ES6 classes ===");
console.log(laptop.getProductDetails(), laptop.getWarrantyDetails());
console.log(shirt.getProductDetails(), shirt.getSizeDetails());

const calculateFinalPrice = (price, discountPercentage) =>
  price - (price * discountPercentage) / 100;

const customerName = "Rahul";
const customerOrder = "Laptop";
const orderTotal = 50000;
console.log(`Hello ${customerName}, your order of ${customerOrder} is confirmed. Total: ${orderTotal}`);

const customer = { name: "Rahul", email: "rahul@gmail.com", city: "Mumbai" };
const { name, email } = customer;
console.log({ name, email });


const calculateTotal = (...prices) =>
  prices.reduce((total, price) => total + price, 0);
console.log("Calculated total:", calculateTotal(50000, 800, 1500));

const originalProduct = { name: "Laptop", price: 50000 };
const updatedProduct = { ...originalProduct, price: 45000 };
console.log("Original:", originalProduct);
console.log("Updated copy:", updatedProduct);

