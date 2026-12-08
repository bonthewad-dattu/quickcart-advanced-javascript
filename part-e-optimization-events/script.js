"use strict";

const debounce = (callback, delay) => {
  let timeoutId;
  return (...argumentsList) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(
      () => callback(...argumentsList),
      delay,
    );
  };
};

const throttle = (callback, delay) => {
  let lastRun = 0;
  return (...argumentsList) => {
    const now = Date.now();
    if (now - lastRun >= delay) {
      lastRun = now;
      callback(...argumentsList);
    }
  };
};

const calculateDiscount = (price, percentage) =>
  price - (price * percentage) / 100;

const memoize = (calculation) => {
  const cache = new Map();
  return (...argumentsList) => {
    const key = JSON.stringify(argumentsList);
    if (cache.has(key)) {
      return { value: cache.get(key), fromCache: true };
    }
    const value = calculation(...argumentsList);
    cache.set(key, value);
    return { value, fromCache: false };
  };
};

const calculateDiscountMemoized = memoize(calculateDiscount);

const searchInput = document.querySelector("#searchInput");
const searchStatus = document.querySelector("#searchStatus");
const eventStatus = document.querySelector("#eventStatus");
const bubblingList = document.querySelector("#bubblingList");
const discountButton = document.querySelector("#discountButton");
const discountStatus = document.querySelector("#discountStatus");

const runSearch = debounce((searchTerm) => {
  searchStatus.textContent = `Searching for: ${searchTerm || "(empty)"}`;
}, 500);

searchInput.addEventListener("input", (event) => {
  runSearch(event.currentTarget.value);
});

const runScrollHandler = throttle(() => {
  eventStatus.textContent = `Scroll position: ${window.scrollY}px`;
}, 1000);

window.addEventListener("scroll", runScrollHandler);

// Demonstrates bubbling: a button click reaches each ancestor.
bubblingList.querySelectorAll(".product").forEach((product) => {
  product.addEventListener("click", (event) => {
    if (event.target.closest(".remove-button")) {
      eventStatus.textContent = "Button click bubbled to the article.";
    }
  });
});

// Demonstrates delegation and stopPropagation: one list listener handles every
// current and future remove button, then stops the click before outer handlers.
bubblingList.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-button");
  if (!removeButton) {
    return;
  }

  const product = removeButton.closest(".product");
  product.remove();
  eventStatus.textContent = "Removed through event delegation.";
  event.stopPropagation();
});

discountButton.addEventListener("click", () => {
  const result = calculateDiscountMemoized(50000, 10);
  discountStatus.textContent = `Final price: ${result.value} (${result.fromCache ? "from cache" : "fresh calculation"})`;
});

