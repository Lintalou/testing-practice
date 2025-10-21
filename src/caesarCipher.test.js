import { caesarCipher } from "./caesarCipher";

test("simple strings", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("julius caesar", 3)).toBe("mxolxv fdhvdu");
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
})

test("punctuation and higher shift", () => {
    expect(caesarCipher("Hello, World!", 15)).toBe("Wtaad, Ldgas!");
    expect(caesarCipher("!>,./.,,|||", 3)).toBe("!>,./.,,|||");
})

test("really high shift", () => {
    expect(caesarCipher("julius caesar", 33)).toBe("qbspbz jhlzhy");
})

test("negative shift", () => {
    expect(caesarCipher("abc", -3)).toBe("xyz");
})