import { reverseString } from "./reverseString";

test("take some strings and return them reversed", () => {
    expect(reverseString("chicken")).toBe("nekcihc");
    expect(reverseString("ssass")).toBe("ssass");
})