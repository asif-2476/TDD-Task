const StringCalculator = require("./stringCalculator");

describe("StringCalculator", () => {
  let calc;
  beforeEach(() => {
    calc = new StringCalculator();
  });

  test("returns 0 for empty string", () => {
    expect(calc.add("")).toBe(0);
  });

  test("returns number itself for single number", () => {
    expect(calc.add("5")).toBe(5);
  });

  test("sums two numbers separated by comma", () => {
    expect(calc.add("1,5")).toBe(6);
  });

  test("sums multiple numbers", () => {
    expect(calc.add("1,2,3,4")).toBe(10);
  });

  test("handles newline as delimiter too", () => {
    expect(calc.add("1\n2,3")).toBe(6);
  });

  test("supports custom delimiter", () => {
    expect(calc.add("//;\n1;2")).toBe(3);
  });

  test("throws error on negative numbers", () => {
    expect(() => calc.add("1,-2,3")).toThrow("negative numbers not allowed: -2");
  });
});
