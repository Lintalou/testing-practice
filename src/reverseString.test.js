import { reverse } from "./reverseString";

test("take some strings and return them reversed", () => {
    expect(reverse("chicken")).toBe("nekcihc");
    expect(reverse("ssass")).toBe("ssass");
})