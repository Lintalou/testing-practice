import { Calculator } from "./calculator";

test("addition", () => {
    expect(Calculator.add(6, 2)).toBe(8);
    expect(Calculator.add(45, 25)).toBe(70);
})