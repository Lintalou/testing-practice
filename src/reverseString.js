function reverseString(string) {
    const splitted = string.split("");
    const reversed = splitted.reverse().join("");

    return reversed;
}

export { reverseString };