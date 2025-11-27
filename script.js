// 1. Function to generate a random hex color code (like #A3F2C1)
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// 2. Get the main container element from the HTML file
const appContainer = document.getElementById('app-container');

// 3. Add an event listener to the container. 
//    It waits for a 'click' event (or a 'tap' on a mobile screen)
appContainer.addEventListener('click', function() {
  // When clicked, call the getRandomColor function
  const newColor = getRandomColor();

  // Change the background-color style of the container
  appContainer.style.backgroundColor = newColor;
});

console.log("App loaded! Click anywhere to start.");