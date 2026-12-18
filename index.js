/*** Light Mode ***
  
  Purpose:
  - Use this starter code to add a light mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
const themeButton = document.getElementById('theme-button');
// variable to control the text of the button when clicked

// Step 2: Write the callback function
const toggleLightMode = () => {
    // Write your code here
    // This section will run whenever the button is clicked
    if (document.body.classList.toggle('light-mode')) {
      themeButton.innerText = 'Dark Mode';
    } else {
      themeButton.innerText = 'Light Mode';
    }
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleLightMode as its callback function
themeButton.addEventListener('click', toggleLightMode);

/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [ ] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: Add your query for the submit RSVP button here
const rsvpButton = document.getElementById('rsvp-button');
let count = 3;

const addParticipant = (person) => {
  // Step 2: Write your code to manipulate the DOM here
  const newParticipant = document.createElement('p');
  newParticipant.textContent = `🛞 ${person.name} is rolling in with a ${person.ride}.`;
  const div = document.querySelector('.rsvp-participants');
  const counterText = document.getElementById('counter');
  div.insertBefore(newParticipant, counterText);
  count += 1;
  counterText.textContent =  `🔥 ${count} drivers have RSVP'd to this event!`;
}

// Step 3: Add a click event listener to the submit RSVP button here
//link button with rsvp form area 
const registerButton = document.getElementById('register-btn');
registerButton.addEventListener('click', () => {
  document.getElementById('rsvp').scrollIntoView();
});

//link schedule button with schedule section
const scheduleButton = document.getElementById('view-btn');
scheduleButton.addEventListener('click', () => {
  document.getElementById('schedule').scrollIntoView();
})


/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {

  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements;

  let person = {
    name: rsvpInputs[0].value.trim(),
    email: rsvpInputs[1].value.trim(),
    ride: rsvpInputs[2].value.trim()
  }
  // TODO: Loop through all inputs
  for (let i = 0; i < rsvpInputs.length; i++){
    // TODO: Inside loop, validate the value of each input
    if (rsvpInputs[i].value.trim().length < 2){ 
      containsErrors = true;
      rsvpInputs[i].classList.add('error');
    } else {
      rsvpInputs[i].classList.remove('error');
    }
  }
  
  // if statement to check if the email contains the @
  const email = document.getElementById('email');
  if (!email.value.includes('@')) {
      containsErrors = true;
      email.classList.add('error');
  }
    
  // TODO: If no errors, call addParticipant() and clear fields
  if (containsErrors == false){
    addParticipant(person);
    toggleModal(person);
    for (let i = 0; i < rsvpInputs.length; i++) {
      rsvpInputs[i].value="";
    }
  }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
rsvpButton.addEventListener('click', validateForm);

/*** Scroll Animations ***
  
  Purpose:
  - Use this starter code to add scroll animations to your website.

  When To Modify:
  - [ ] Project 8 (REQUIRED FEATURE)
  - [ ] Any time after
***/

// Step 1: Select all elements with the class 'revealable'.
let revealableContainers = document.querySelectorAll('.revealable');

// Step 2: Write function to reveal elements when they are in view.
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        // Get current height of container and window
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);

        // If the container is within range, add the 'active' class to reveal
        if (topOfRevealableContainer < windowHeight - revealDistance) {
            revealableContainers[i].classList.add('active');
        }
        // If the container is not within range, hide it by removing the 'active' class
        else { 
            revealableContainers[i].classList.remove('active');
        }
    }
}

// Step 3: Whenever the user scrolls, check if any containers should be revealed
window.addEventListener('scroll', reveal);
reveal();

// Stretch feature: 
const motionButton = document.getElementById('reduce-motion'); //variable to control the Reduce motion button

const reduceMotion = () => {
  if (document.body.classList.toggle('reduce-motion')) {
    /* for loop to iterate through the elements that contains the class called revealable */
    for (let i = 0; i < revealableContainers.length; i++){
      let current = revealableContainers[i];
      current.classList.remove('revealable');
    }
    motionButton.innerText = 'Activate animations';
  } else {
    for (let i = 0; i < revealableContainers.length; i++){
      let current = revealableContainers[i];
      current.classList.add('revealable');
    }
    reveal(); 
    motionButton.innerText = 'Reduce Motion';
  }
}

motionButton.addEventListener('click', reduceMotion);

/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/
/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

// Animation variables
let rotateFactor = 0;
let modalImage = document.querySelector('#success-modal img');

// Alternates the image between two angles
const animateImage = () => {
    if (rotateFactor === 0) {
        rotateFactor = -10;
    } else {
        rotateFactor = 0;
    }
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

const toggleModal = (person) => {
    let modal = document.getElementById('success-modal');
    let modalContent = document.getElementById('modal-text');

    // Show the modal
    modal.style.display = "flex";

    // Personalized message
    modalContent.textContent = `🌅 Locked in, ${person.name}! See you and your ${person.ride} at The Sun City Meet when the sun drops down. Roll in by 5:00 PM and represent 915.`;

    // Start the image animation (repeats every 500 ms)
    const animation = setInterval(animateImage, 500);

    // After 5 seconds: hide the modal and stop the animation
    setTimeout(() => {
      modal.style.display = "none";
      clearInterval(animation);
    }, 5000);
}