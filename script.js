class AppConfig {
  constructor() {
    if (AppConfig.instance) return AppConfig.instance;
    this.currency = "₹";
    this.tax = 0.05;
    this.discount = 0.1;
    AppConfig.instance = this;
  }
  getConfig() {
    return `Currency: ${this.currency}\nTax: ${this.tax * 100}%\nDiscount: ${
      this.discount * 100
    }%`;
  }
  setTax(val) {
    this.tax = val;
  }
  setDiscount(val) {
    this.discount = val;
  }
  reset() {
    this.tax = 0.05;
    this.discount = 0.1;
  }
}
window.appConfig = new AppConfig();

class BankServer {
  constructor() {
    if (BankServer.instance) return BankServer.instance;
    this.balance = 1000;
    this.history = [];
    BankServer.instance = this;
  }
  deposit(amt) {
    this.balance += amt;
    this.history.push(`Deposited ₹${amt}`);
  }
  withdraw(amt) {
    if (amt <= this.balance) {
      this.balance -= amt;
      this.history.push(`Withdrew ₹${amt}`);
    } else this.history.push("Failed: Insufficient Funds");
  }
  clearHistory() {
    this.history = [];
  }
  getDetails() {
    return { balance: this.balance, history: this.history };
  }
}
window.bankServer = new BankServer();

class ShoppingCart {
  constructor() {
    if (ShoppingCart.instance) return ShoppingCart.instance;
    this.items = [];
    ShoppingCart.instance = this;
  }
  add(item) {
    this.items.push(item);
  }
  remove() {
    this.items.pop();
  }
  clear() {
    this.items = [];
  }
  list() {
    return this.items;
  }
}
window.shoppingCart = new ShoppingCart();

class RideManager {
  constructor() {
    if (RideManager.instance) return RideManager.instance;
    this.ride = null;
    RideManager.instance = this;
  }
  book(pickup, drop) {
    this.ride = { pickup, drop, status: "Ongoing" };
  }
  updateDrop(newDrop) {
    if (this.ride) this.ride.drop = newDrop;
  }
  end() {
    this.ride = null;
  }
  getRide() {
    return this.ride;
  }
}
window.rideManager = new RideManager();
