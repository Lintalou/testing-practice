import { Calculator } from "./calculator";

test("addition", () => {
    expect(Calculator.add(6, 2)).toBe(8);
    expect(Calculator.add(45, 25)).toBe(70);
})

test("subtraction", () => {
    expect(Calculator.sub(8, 2)).toBe(6);
    expect(Calculator.sub(20, 40)).toBe(-20);
})

test("multiply", () => {
    expect(Calculator.multiply(5, 5)).toBe(25);
    expect(Calculator.multiply(-5, 5)).toBe(-25);
    expect(Calculator.multiply(8, 3)).toBe(24);
})

test("division", () => {
    expect(Calculator.divide(8, 2)).toBe(4);
    expect(Calculator.divide(3, 2)).toBe(1.5);
})