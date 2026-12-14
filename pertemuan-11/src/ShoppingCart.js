class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (!item || typeof item.name !== 'string' || item.name.trim() === '') {
      throw new Error('Invalid item');
    }

    if (typeof item.price !== 'number' || item.price < 0) {
      throw new Error('Price cannot be negative');
    }

    const quantity = item.quantity ?? 1;

    const existing = this.items.find((i) => i.name === item.name);
    if (existing) {
      existing.quantity += quantity;
      return;
    }

    this.items.push({
      name: item.name,
      price: item.price,
      quantity,
    });
  }

  removeItem(name) {
    const index = this.items.findIndex((item) => item.name === name);

    if (index === -1) {
      throw new Error('Item not found');
    }

    this.items.splice(index, 1);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  calculateTotal(discountRate = 0, taxRate = 0) {
    if (discountRate < 0 || discountRate > 1) {
      throw new Error('Invalid discount rate');
    }

    if (taxRate < 0 || taxRate > 1) {
      throw new Error('Invalid tax rate');
    }

    const subtotal = this.calculateSubtotal();
    const afterDiscount = Math.round(subtotal * (1 - discountRate));
    const total = Math.round(afterDiscount * (1 + taxRate));

    return total;
  }

  getItemCount() {
    return this.items.length;
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
