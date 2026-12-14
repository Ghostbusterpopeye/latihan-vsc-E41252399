const User = require('../src/User');

describe('User', () => {
  describe('when data is valid', () => {
    let user;

    beforeEach(() => {
      user = new User('John', 'john@test.com', 25);
    });

    test('should return name when getName is called', () => {
      expect(user.getName()).toBe('John');
    });

    test('should return email when getEmail is called', () => {
      expect(user.getEmail()).toBe('john@test.com');
    });

    test('should return age when getAge is called', () => {
      expect(user.getAge()).toBe(25);
    });
  });

  describe('when name is empty', () => {
    test('should throw Name required when name is null', () => {
      expect(() => new User(null, 'john@test.com', 25)).toThrow(
        'Name required'
      );
    });

    test('should throw Name required when name is undefined', () => {
      expect(() => new User(undefined, 'john@test.com', 25)).toThrow(
        'Name required'
      );
    });

    test('should throw Name required when name is empty string', () => {
      expect(() => new User('', 'john@test.com', 25)).toThrow('Name required');
    });

    test('should throw Name required when name is only spaces', () => {
      expect(() => new User('   ', 'john@test.com', 25)).toThrow(
        'Name required'
      );
    });
  });

  describe('when email is invalid', () => {
    test('should throw Invalid email when email is null', () => {
      expect(() => new User('John', null, 25)).toThrow('Invalid email');
    });

    test('should throw Invalid email when email is undefined', () => {
      expect(() => new User('John', undefined, 25)).toThrow('Invalid email');
    });

    test('should throw Invalid email when email is empty', () => {
      expect(() => new User('John', '', 25)).toThrow('Invalid email');
    });

    test('should throw Invalid email when email format is wrong', () => {
      expect(() => new User('John', 'john@test', 25)).toThrow('Invalid email');
    });

    test('should throw Invalid email when email has space', () => {
      expect(() => new User('John', 'john test.com', 25)).toThrow(
        'Invalid email'
      );
    });
  });

  describe('when age is invalid', () => {
    test('should throw Invalid age when age is negative', () => {
      expect(() => new User('John', 'john@test.com', -1)).toThrow(
        'Invalid age'
      );
    });

    test('should throw Invalid age when age is greater than 150', () => {
      expect(() => new User('John', 'john@test.com', 151)).toThrow(
        'Invalid age'
      );
    });

    test('should throw Invalid age when age is 151', () => {
      expect(() => new User('John', 'john@test.com', 151)).toThrow(
        'Invalid age'
      );
    });
  });

  describe('when boundary values are valid', () => {
    test('should allow age zero when age is 0', () => {
      const user = new User('John', 'john@test.com', 0);
      expect(user.getAge()).toBe(0);
    });

    test('should allow age one hundred fifty when age is 150', () => {
      const user = new User('John', 'john@test.com', 150);
      expect(user.getAge()).toBe(150);
    });
  });
});
