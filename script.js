// ____________________________
// Object-Oriented Programming (OOP)
// ____________________________

class Pet {
    constructor(name, soundText, image, soundUrl) {
      this.name = name;
      this.soundText = soundText;
      this.image = image;
      this.soundUrl = new Audio(soundUrl); // Audio element
      this.playCount = 0;
    }
  
    speak() {
      alert(this.soundText);
      this.soundUrl.currentTime = 0; // Restart on each click
      this.soundUrl.play();
    }
  
    play() {
      this.playCount++;
      this.speak();
      updateCounter(this.playCount);
      showFunActions(this.name);
    }
  }
  
  // Global variable to store the chosen pet
  let currentPet = null;
  
  // ____________________________
  // Function to choose a pet
  // ____________________________
  function choosePet(type) {
    if (type === 'dog') {
      currentPet = new Pet('Dog', 'Woof! 🐶', 'Dog.jpeg', 'Media/big-dog-barking-300504.mp3');
    } else if (type === 'cat') {
      currentPet = new Pet('Cat', 'Meow! 🐱', 'Cat.jpeg', 'Media/cat-meow-8-fx-306184.mp3');
    } else if (type === 'bird') {
      currentPet = new Pet('Bird', 'Tweet! 🐦', 'bird.jpeg', 'Media/birds-chirping-241045.mp3');
    } else if (type === 'rabbit') {
      currentPet = new Pet('Rabbit', 'Squeak! 🐰', 'rabbit.jpeg', 'Media/rabbit-sounds-358172.mp3');
    }
  
    // Update UI
    document.getElementById('petImage').src = currentPet.image;
    document.getElementById('game').style.display = 'block';
    updateCounter(0);
    showFunActions(currentPet.name);
  }
  
  // ____________________________
  // Function to play with the pet
  // ____________________________
  function playWithPet() {
    if (currentPet) {
      currentPet.play();
    }
  }
  
  // ____________________________
  // Function to update the counter
  // ____________________________
  function updateCounter(count) {
    document.getElementById('counter').innerText = `Times played: ${count}`;
  }
  
  // ____________________________
  // Function: Show Fun Pet Actions
  // ____________________________
  function showFunActions(petName) {
    let actions = [];
  
    switch (petName.toLowerCase()) {
      case 'dog':
        actions = ['Bark', 'Wag Tail', 'Fetch Ball'];
        break;
      case 'cat':
        actions = ['Meow', 'Purr', 'Chase Mouse'];
        break;
      case 'bird':
        actions = ['Chirp', 'Whistle', 'Trill'];
        break;
      case 'rabbit':
        actions = ['Squeak', 'Hop Around', 'Nibble'];
        break;
      default:
        actions = ['Just chilling...'];
    }
  
    const actionBox = document.getElementById('actions');
    actionBox.innerHTML = '<strong>Fun Actions:</strong><br>';
  
    for (let i = 0; i < actions.length; i++) {
      actionBox.innerHTML += `✅ ${actions[i]}<br>`;
    }
  }