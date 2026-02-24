function displayPlayers() {
    const players = [
        "Messi - Forward",
        "Ronaldo - Forward",
        "Neymar - Forward",
        "De Bruyne - Midfielder",
        "Kante - Midfielder",
        "Van Dijk - Defender",
        "Alisson - Goalkeeper",
    ];

    const filteredPlayers = players.filter(
        element => element.includes("Midfielder")
    );

    console.log(filteredPlayers);
    return filteredPlayers;
}
displayPlayers();
