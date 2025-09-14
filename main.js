function showConfig() { document.getElementById("foodOutput").innerText = appConfig.getConfig(); }
function updateTax() { appConfig.setTax(0.18); showConfig(); }
function updateDiscount() { appConfig.setDiscount(0.25); showConfig(); }
function resetConfig() { appConfig.reset(); showConfig(); }

function deposit() { bankServer.deposit(500); checkBalance(); }
function withdraw() { bankServer.withdraw(300); checkBalance(); }
function withdrawBig() { bankServer.withdraw(5000); checkBalance(); }
function checkBalance() {
  const data = bankServer.getDetails();
  document.getElementById("bankOutput").innerText =
    `Balance: ₹${data.balance}\nHistory:\n${data.history.join("\n")}`;
}
function clearHistory() { bankServer.clearHistory(); checkBalance(); }


function addLaptop() { shoppingCart.add({ name: "Laptop", price: 50000 }); showCart(); }
function addPhone() { shoppingCart.add({ name: "Phone", price: 20000 }); showCart(); }
function addHeadphones() { shoppingCart.add({ name: "Headphones", price: 2000 }); showCart(); }
function removeItem() { shoppingCart.remove(); showCart(); }
function showCart() {
  const items = shoppingCart.list();
  document.getElementById("ecomOutput").innerText =
    items.length ? items.map(i => `${i.name} - ₹${i.price}`).join("\n") : "Cart is empty!";
}
function clearCart() { shoppingCart.clear(); showCart(); }

function bookRide() {
  let p = document.getElementById("pickup").value;
  let d = document.getElementById("drop").value;
  rideManager.book(p, d);
  showRide();
}
function updateRide() {
  let d = prompt("Enter new drop location:");
  rideManager.updateDrop(d);
  showRide();
}
function endRide() { rideManager.end(); showRide(); }
function showRide() {
  const r = rideManager.getRide();
  document.getElementById("rideOutput").innerText =
    r ? `Pickup: ${r.pickup}\nDrop: ${r.drop}\nStatus: ${r.status}` : "No active ride!";
}
