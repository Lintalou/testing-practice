function capitalize(string) {
    const splitted = string.split("");
    const firstLetter = splitted.shift();

    splitted.unshift(firstLetter.toUpperCase());
    return splitted.join("");
}

export { capitalize };