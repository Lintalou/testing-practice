function analyze(arr) {
    const average = arr.reduce((previous, current) => previous + current, 0) / arr.length;
    const min = arr.sort((a, b) => a - b)[0];
    const max = arr.sort((a, b) => a - b)[arr.length - 1];
    const length = arr.length;

    return {
        average: average,
        min: min,
        max: max,
        length: length
    }
}

export { analyze }