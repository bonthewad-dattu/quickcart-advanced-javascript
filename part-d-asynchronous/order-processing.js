"use strict";

console.log("=== Event loop prediction ===");
console.log("Order Started");
setTimeout(() => console.log("Payment Processing"), 0);
Promise.resolve().then(() => console.log("Payment Successful"));
console.log("Order Completed");

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

console.log("\n=== Callback sequence ===");
const validateOrder = (callback) => {
  setTimeout(() => {
    console.log("Order Validated");
    callback();
  }, 1000);
};

const processPayment = (callback) => {
  setTimeout(() => {
    console.log("Payment Completed");
    callback();
  }, 1000);
};

const sendConfirmation = (callback) => {
  setTimeout(() => {
    console.log("Confirmation Sent");
    callback();
  }, 1000);
};

validateOrder(() => {
  processPayment(() => {
    sendConfirmation(() => {
      console.log("Callback order processing complete");
    });
  });
});

const validateOrderPromise = () =>
  wait(1000).then(() => {
    console.log("Order Validated");
  });

const processPaymentPromise = () =>
  wait(1000).then(() => {
    console.log("Payment Completed");
  });

const sendConfirmationPromise = () =>
  wait(1000).then(() => {
    console.log("Confirmation Sent");
  });

setTimeout(() => {
  console.log("\n=== Promise chain ===");
  validateOrderPromise()
    .then(processPaymentPromise)
    .then(sendConfirmationPromise)
    .then(() => console.log("Promise order processing complete"))
    .catch((error) => console.error("Order failed:", error));
}, 3500);

async function placeOrder() {
  try {
    await validateOrderPromise();
    await processPaymentPromise();
    await sendConfirmationPromise();
    console.log("Order Success");
  } catch (error) {
    console.error("Order Failure:", error);
  }
}

setTimeout(() => {
  console.log("\n=== Async/await ===");
  placeOrder();
}, 7000);

const productsAPI = () =>
  new Promise((resolve) => setTimeout(() => resolve("Products Loaded"), 1000));
const paymentAPI = () =>
  new Promise((_, reject) =>
    setTimeout(() => reject("Payment Service Failed"), 1500),
  );
const deliveryAPI = () =>
  new Promise((resolve) => setTimeout(() => resolve("Delivery Loaded"), 2000));

setTimeout(() => {
  console.log("\n=== Promise combinators ===");
  const mockRequests = [productsAPI(), paymentAPI(), deliveryAPI()];

  Promise.all(mockRequests).catch((error) =>
    console.log("Promise.all:", error),
  );

  Promise.allSettled(mockRequests).then((results) =>
    console.log("Promise.allSettled:", results),
  );

  Promise.race(mockRequests).then(
    (result) => console.log("Promise.race:", result),
    (error) => console.log("Promise.race:", error),
  );

  Promise.any(mockRequests).then(
    (result) => console.log("Promise.any:", result),
    (error) => console.log("Promise.any:", error.errors),
  );
}, 10500);

