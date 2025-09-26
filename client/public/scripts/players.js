const renderPlayers = async () => {
    const response = await fetch('/players');
    const data = await response.json();

    const mainContent = document.getElementById('main-content');

    if (data) {
        data.map(player => {

            //card
            const card = document.createElement('div');
            card.classList.add('card');

            //top-container
            const topContainer = document.createElement('div');
            topContainer.classList.add('top-container');
            topContainer.style.backgroundImage = `url(${player.image})`;

            // bottom-container
            const bottomContainer = document.createElement('div');
            bottomContainer.classList.add('bottom-container');

            // player name
            const name = document.createElement('h3');
            name.textContent = `${player.name}`;
            bottomContainer.appendChild(name);

            //player position 
            const position = document.createElement('p');
            position.textContent = `Position: ${player.position}`;
            bottomContainer.appendChild(position);

            // player team
            const team = document.createElement('p');
            team.textContent = `Team: ${player.club}`;
            bottomContainer.appendChild(team);

            // more button
            const moreButton = document.createElement('a');
            moreButton.textContent = 'More >';
            moreButton.href = `/players/${player.id}`;
            moreButton.setAttribute('role', 'button');
            bottomContainer.appendChild(moreButton);

            // append card with top and bottom container 
            card.appendChild(topContainer);
            card.appendChild(bottomContainer);

            // append card to main content 
            mainContent.appendChild(card);

        })

    }
    else {
        const h2 = document.createElement('h2');
        h2.textContent = "No Players Available!";
        mainContent.append(h2);

    }
};

const requestedUrl = window.location.href.split('/').pop()

if (requestedUrl) {
    window.location.href = '../404.html'
} else {
    renderPlayers()
}

