const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  describe('when cart is created', () => {
    test('should have zero items when cart is empty', () => {
      const cart = new ShoppingCart();
      expect(cart.getItemCount()).toBe(0);
    });

    test('should have zero subtotal when cart is empty', () => {
      const cart = new ShoppingCart();
      expect(cart.calculateSubtotal()).toBe(0);
    });
  });

  describe('when addItem is called', () => {
    test('should add item when valid item is provided', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });

      expect(cart.getItemCount()).toBe(1);
    });

    test('should throw Invalid item when item name is empty', () => {
      const cart = new ShoppingCart();
      expect(() => cart.addItem({ name: '', price: 1000 })).toThrow(
        'Invalid item'
      );
    });

    test('should throw Invalid item when item is undefined', () => {
      const cart = new ShoppingCart();
      expect(() => cart.addItem(undefined)).toThrow('Invalid item');
    });

    test('should throw Price cannot be negative when price is negative', () => {
      const cart = new ShoppingCart();
      expect(() => cart.addItem({ name: 'Buku', price: -100 })).toThrow(
        'Price cannot be negative'
      );
    });

    test('should default quantity to one when quantity is not provided', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });

      expect(cart.calculateSubtotal()).toBe(50000);
    });

    test('should increase quantity when same item name is added', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });
      cart.addItem({ name: 'Buku', price: 50000, quantity: 2 });

      expect(cart.getItemCount()).toBe(1);
      expect(cart.calculateSubtotal()).toBe(150000);
    });
  });

  describe('when removeItem is called', () => {
    test('should remove item when item exists', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });
      cart.removeItem('Buku');

      expect(cart.getItemCount()).toBe(0);
    });

    test('should throw Item not found when item does not exist', () => {
      const cart = new ShoppingCart();
      expect(() => cart.removeItem('Buku')).toThrow('Item not found');
    });
  });

  describe('when calculateSubtotal is called', () => {
    test('should calculate subtotal when cart has multiple items', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });
      cart.addItem({ name: 'Pensil', price: 10000, quantity: 3 });

      expect(cart.calculateSubtotal()).toBe(80000);
    });
  });

  describe('when calculateTotal is called', () => {
    test('should return subtotal when no discount or tax is applied', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });

      expect(cart.calculateTotal()).toBe(100000);
    });

    test('should apply discount then tax when rates are valid', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });

      expect(cart.calculateTotal(0.2, 0.1)).toBe(88000);
    });

    test('should throw Invalid discount rate when discount is greater than one', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });
      expect(() => cart.calculateTotal(1.5, 0.1)).toThrow(
        'Invalid discount rate'
      );
    });

    test('should throw Invalid discount rate when discount is negative', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });
      expect(() => cart.calculateTotal(-0.1, 0.1)).toThrow(
        'Invalid discount rate'
      );
    });

    test('should throw Invalid tax rate when tax is greater than one', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });
      expect(() => cart.calculateTotal(0.1, 1.5)).toThrow('Invalid tax rate');
    });

    test('should throw Invalid tax rate when tax is negative', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 100000 });
      expect(() => cart.calculateTotal(0.1, -0.1)).toThrow('Invalid tax rate');
    });
  });

  describe('when clear is called', () => {
    test('should empty cart when clear is called', () => {
      const cart = new ShoppingCart();
      cart.addItem({ name: 'Buku', price: 50000 });
      cart.clear();

      expect(cart.getItemCount()).toBe(0);
      expect(cart.calculateSubtotal()).toBe(0);
    });
  });
});
