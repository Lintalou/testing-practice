function generateCipherAlphabet(alphabet, key) {
    const cipherAlphabet = new Array(26);
    const keyMod = key % 26

    alphabet.forEach((letter) => {
        const letterIndex = alphabet.indexOf(letter);

        if (keyMod < 0) {
            if (letterIndex - keyMod >= alphabet.length) {
                const newIndex = (letterIndex - keyMod) - alphabet.length;

                cipherAlphabet[newIndex] = letter;
            } else {
                const newIndex = letterIndex - keyMod;

                cipherAlphabet[newIndex] = letter;
            }
        } else {
            if (letterIndex - keyMod < 0) {
                const newIndex = (letterIndex - keyMod) + alphabet.length;

                cipherAlphabet[newIndex] = letter;
            } else {
                const newIndex = letterIndex - keyMod;

                cipherAlphabet[newIndex] = letter;
            }
        }
    })

    return cipherAlphabet;
}

function caesarCipher(string, key) {
    const plainAlphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o",
        "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];

    const cipherAlphabet = generateCipherAlphabet(plainAlphabet, key);

    const encryptedStringArr = [];
    const stringSplitted = string.split("");

    stringSplitted.forEach((letter) => {
        const letterIndexInAlphabet = plainAlphabet.indexOf(letter.toLowerCase());

        if (!plainAlphabet.includes(letter.toLowerCase())) {
            encryptedStringArr.push(letter);
            return;
        }

        if (letter !== letter.toLowerCase()) {
            encryptedStringArr.push(cipherAlphabet[letterIndexInAlphabet].toUpperCase());
        } else {
            encryptedStringArr.push(cipherAlphabet[letterIndexInAlphabet]);
        }
    })

    return encryptedStringArr.join("");
}

export { caesarCipher };