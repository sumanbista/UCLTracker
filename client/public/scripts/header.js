const header = document.querySelector('header');

const headerContainer = document.createElement('div');
headerContainer.className = 'header-container';

const headerLeft = document.createElement('div');
headerLeft.className = 'header-left';

// logo
const logo = document.createElement('img');
logo.src = '/logo.png';
logo.alt = 'UCL Tracker Logo';

// title
const title = document.createElement('h1');
title.textContent = 'UCL Tracker';

// append logo + title
headerLeft.appendChild(logo);
headerLeft.appendChild(title);


const headerRight = document.createElement('div');
headerRight.className = 'header-right';

const headerButton = document.createElement('button');
headerButton.textContent = 'Home';

headerButton.addEventListener('click', function handleClick() {
  window.location = '/';
});

headerRight.appendChild(headerButton);


headerContainer.appendChild(headerLeft);
headerContainer.appendChild(headerRight);

header.appendChild(headerContainer);

