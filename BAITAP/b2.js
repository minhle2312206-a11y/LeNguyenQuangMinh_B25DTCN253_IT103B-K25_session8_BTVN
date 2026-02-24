function getUpperNames() {
    const playersName = [
        "Messi",
        "Ronaldo",
        "Neymar",
        "De Bruyne",
        "Kante",
        "Van Dijk",
        "Alisson",
    ];

    const upperNames = playersName.map(name => name.toUpperCase());
    return upperNames;
}

console.log(getUpperNames());