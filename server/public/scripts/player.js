const renderPlayer = async () => {
    const requestedID = parseInt(window.location.href.split('/').pop());
    const response = await fetch('/players')
    const data = await response.json()

    const playerContent = document.getElementById('player-content');
    let player

    player = data.find(player => player.id === requestedID);

    if (player) {
        // player image
        document.getElementById('image').src = player.image;

        // player's detail
        document.getElementById('name').textContent = player.name
        document.getElementById('team').textContent = `Team: ${player.club}`
        document.getElementById('position').textContent = `Position: ${player.position}`
        document.getElementById('nationality').textContent = `Nationality: ${player.nationality}`
        document.getElementById('goals').textContent = `Goals: ${player.goals}`
        document.getElementById('assists').textContent = `Assists: ${player.assists}`
        document.getElementById('appearances').textContent = `Appearances: ${player.appearances}`
        document.title = `${player.name} | UCL Tracker`
    }
    else {
        const message = document.createElement('h2');
        message.textContent = "No Players Available!";
        playerContent.appendChild(message);

    }
}

renderPlayer();