"use strict";

const shippingform = document.getElementById("shippingForm");
const resultBox = document.getElementById("resultBox");
const displayCost = document.getElementById("totalCost");
const displayBreakdown = document.getElementById("calcBreakdown");

const shippingRates = {
  asia: { base: 25.0, perItem: 2.5 },
  europe: { base: 45.0, perItem: 4.0 },
  na: { base: 55.0, perItem: 4.5 },
  mena: { base: 60.0, perItem: 5.0 },
};

shippingform.addEventListener("submit", function (e) {
  e.preventDefault();
  const region = document.getElementById("region").value;
  const quantity = parseInt(document.getElementById("quantity").value, 10);

  if (!region || isNaN(quantity) || quantity <= 0) return;
  const rate = shippingRates[region];
  const total = rate.base + rate.perItem * quantity;

  displayCost.textContent = `$${total.toFixed(2)} USD`;
  displayBreakdown.textContent = ``;
  resultBox.classList.remove("hidden");
});
