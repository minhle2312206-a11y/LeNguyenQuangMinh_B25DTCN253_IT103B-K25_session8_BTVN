function getReversedNames(players) {
    return players
        .map(player => player.split(" - ")[0])
        .reverse();
}
    const players = [
        "Messi - Forward - 25",
        "Ronaldo - Forward - 30",
        "Neymar - Forward - 18",
        "De Bruyne - Midfielder - 8",
        "Kante - Midfielder - 5",
        "Van Dijk - Defender - 2",
        "Alisson - Goalkeeper - 0",
    ];

    const reversedNames = getReversedNames(players);
    console.log(reversedNames);