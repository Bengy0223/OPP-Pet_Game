// ___________________________________________
//        Object-Oriented Programming (OOP)
// ___________________________________________

class Pet {
    constructor(name, sound, image) {
      this.name = name;
      this.sound = sound;
      this.image = image;
      this.playCount = 0;
    }
  
    speak() {
      alert(this.sound);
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
  
  // ___________________________________________
  //        Function to choose a pet
  // ___________________________________________
  
  function choosePet(type) {
    if (type === 'dog') {
      currentPet = new Pet('Dog', 'Woof! 🐶', 'Dog.jpeg');
    } else {
      currentPet = new Pet('Cat', 'Meow! 🐱', 'Cat.jpeg');
    }
  
    document.getElementById('petImage').src = currentPet.image;
    document.getElementById('game').style.display = 'block';
    updateCounter(0);
    showFunActions(currentPet.name);
  }
  
  // ___________________________________________
  //        Function to play with the pet
  // ___________________________________________
  
  function playWithPet() {
    if (currentPet) {
      currentPet.play();
    }
  }
  
  // ___________________________________________
  //        Function to update the counter
  // ___________________________________________
  
  function updateCounter(count) {
    document.getElementById('counter').innerText = `Times played: ${count}`;
  }
  
  // ___________________________________________
  //        Function + Loop: Fun pet actions
  // ___________________________________________
  
  function showFunActions(petName) {
    const actions = petName === 'Dog'
      ? ['Bark', 'Wag Tail', 'Fetch Ball']
      : ['Meow', 'Purr', 'Chase Mouse'];
  
    const actionBox = document.getElementById('actions');
    actionBox.innerHTML = '<strong>Fun Actions:</strong><br>';
  
    // Loop through actions and show them
    for (let i = 0; i < actions.length; i++) {
      actionBox.innerHTML += `✅ ${actions[i]}<br>`;
    }
  }
  