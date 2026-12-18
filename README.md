# The Sun City Meet

A responsive single-page website for **The Sun City Meet**, an evening car meet in El Paso, TX.
*El Paso's Premier Auto Showcase. Bring your build, represent 915.*

**Live site:** https://dlalanis69.github.io/event-webpage/

<p align="center">
  <img src="docs/desktop.jpg" alt="Desktop view: navbar, sunset photo of an El Paso bridge, and the event title with Register and Schedule buttons" height="320">
  &nbsp;
  <img src="docs/mobile.jpg" alt="Phone view: the same header stacked in one column, with the navbar on two rows" height="320">
</p>

## About

The page presents a car meet that runs from sunset into the night, open to Imports, Muscle, Euro, Trucks, and Bikes. Visitors can read about the event, check the schedule, watch a video of El Paso at night, and RSVP with their ride.

I built it for **CodePath WEB101**, starting from the course's starter code.

## Features

- **RSVP form with validation.** Name, email, and ride. Fields that are empty or only spaces, and emails without an `@`, are highlighted in red. A valid RSVP adds the driver to the list and updates the counter.
- **Success modal.** A personalized message with an animated GIF that closes on its own after 5 seconds.
- **Light and dark themes.** The site is dark by default; one button switches to a light theme and back.
- **Scroll animations.** Sections fade and slide in as you scroll down, and hide again when you scroll past them.
- **Reduce Motion.** A navbar button that turns the scroll animations off.
- **Responsive layout.** On phones and tablets (768px and below) everything stacks into one column and the navbar wraps onto two rows.
- **Safe user input.** Whatever a visitor types is shown with `textContent`, never `innerHTML`, so it can't inject HTML or scripts.

## Design

- A dark, minimal look with large photos, inspired by high-end car brand websites.
- A color palette based on El Paso at sunset, with gold as the only accent color.
- A zigzag schedule on desktop, where the photos alternate sides.

## Built with

- **HTML5**
- **CSS3:** Flexbox, media queries, custom properties, and transitions
- **JavaScript:** DOM manipulation, events, `classList`, and timers

No frameworks, libraries, or build tools.

## Project structure

```
index.html   page content
style.css    layout, responsive rules, and the light theme
index.js     theme toggle, RSVP form, scroll animations, and modal
img/         photos, favicon, and the modal GIF
docs/        screenshots for this README
```

## Run it locally

```
git clone https://github.com/dlalanis69/event-webpage.git
```

Then open `index.html` in a browser. There's nothing to install.

Opened as a local file, the YouTube video may show "Error 153". It plays normally on the live site or from a local server.

## What I learned

- How the cascade and specificity decide which CSS rule wins, and why the light theme and the media query have to come after the rules they change.
- How Flexbox turns a layout of rows into a single column with a media query, and why phones need the viewport meta tag for that to work.
- How to change the page from JavaScript safely: building elements with `createElement` and `textContent`, and validating form input before using it.

## Credits

- Video: *Downtown El Paso at Night | Cinematic 4K Urban Film* by Kel Reyes, embedded from YouTube.
- Starter code and project structure: CodePath WEB101.
