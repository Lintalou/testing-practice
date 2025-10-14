import { caesarCipher } from "./caesarCipher";

test("simple strings", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("julius caesar", 3)).toBe("mxolxv fdhvdu");
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
})