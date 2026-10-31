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

const addParticipant = (event) => {
    // Step 2: Write your code to manipulate the DOM here

    event.preventDefault();
}

// Step 3: Add a click event listener to the submit RSVP button here

/*** Form Validation [PLACEHOLDER] [ADDED IN UNIT 7] ***/
/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/