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

const addParticipant = (event) => {
  // Step 2: Write your code to manipulate the DOM here
  let name = document.getElementById('name').value;
  let ride = document.getElementById('ride').value;
  const text = document.createElement('p');
  text.textContent = `🛞 ${name} is rolling with a ${ride}.`;
  const div = document.querySelector('.rsvp-participants');
  const counterText = document.getElementById('counter');
  div.insertBefore(text, counterText);
  count += 1;
  counterText.textContent =  `🔥 ${count} drivers have RSVP'd to this event!`;
  event.preventDefault();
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
  // TODO: Loop through all inputs
  for (let i = 0; i < rsvpInputs.length; i++){
    // TODO: Inside loop, validate the value of each input
    if (rsvpInputs[i].value.length < 2){ 
      containsErrors = true;
      rsvpInputs[i].classList.add('error');
    } else {
      rsvpInputs[i].classList.remove('error');
    }
  }
  // TODO: If no errors, call addParticipant() and clear fields
  if (containsErrors == false){
    addParticipant(event);
    for (let i = 0; i < rsvpInputs.length; i++) {
      rsvpInputs[i].value="";
    }
  }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
rsvpButton.addEventListener('click', validateForm);

/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/