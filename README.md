# Leads Finder V2

This is a rebuild of my original Leads Finder web application, which initially utilized vanilla HTML, CSS, and JavaScript.

The Leads Finder web application allows users to generate B2B leads across target categories and locations. Live data is aggregated using a backend business information routing API

## What's New

* The UI is now made using React for a component based architecture with state management, moving away from the previous version's static HTML and vanilla JS DOM manipulation.
* Tailwind CSS is now utilized for styling.
* For a layout that adapts across screen sizes, Flexbox is now implemented throughout the application's frontend. This is an improvement from the fixed px positioning visible on V1.

---

## Features

* Search for businesses by category and location, and uncover further information upon the generated cards, displaying the business' website, email, and phone number.
* Google search integration converting address data into a hyperlink for background verification.
* "mailto:" links on every found email

---

## Tech Stack

**Languages**: JavaScript (ES6+), HTML5, CSS3
**Frontend**: React, Tailwind CSS
**Backend API:** Vercel BizData Businesses API (https://bizdata-web.vercel.app/api/businesses)
**Styling**: Flexbox

---

## Components

* **`App.jsx`:** The main container component which manages the application state (`results`, search queries, and error handling). Also triggers the fetch call to the backend API and passes the data down to its child components.
* **`Header.jsx`:** Renders the web application name and search inputs for niche and location, and sends user actions back up to `App.jsx`. 
* **`Body.jsx`:** Displays the main content area, and conditionally renders the initial prompts, empty and/or error states, or the business cards (styled from a mapped list of results.)
* **`Footer.jsx`:** Renders the bottom footer section of the page.

## Entry / Styling Files
* **`main.jsx`:** JavaScript entry point mounting the root App component into the DOM.
* **`index.html`:** HTML shell file containing the root `<div>` where React injects the application.
* **`index.css`:** Global stylesheet importing Tailwind CSS utilities.

---

## Future Improvements to Come
* Like in V1, I would like to add filter toggles to narrow down search results (such as businesses with or without a website, or only businesses that have a listed email.)
* A loading indicator is also to be added in `Body.jsx` while waiting for the API request to finish.
