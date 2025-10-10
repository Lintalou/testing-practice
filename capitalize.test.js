import { capitalize } from "./capitalize";

test("take some strings and return them capitalized", () => {
    expect(capitalize("sauce")).toBe("Sauce");
    expect(capitalize("poker")).toBe("Poker");
    expect(capitalize("bumble")).toBe("Bumble");
})