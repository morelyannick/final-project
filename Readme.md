# 🌍 Travel Planner & Destination Explorer

## Overview

Travel Planner & Destination Explorer is a web application that helps users discover destinations around the world and organize future trips.

Users can search for countries or cities, view destination information, check current weather conditions, explore destination photos, save favorite places, and create personal travel plans.

This project was created as a final project for the WDD330 course to demonstrate JavaScript skills, API integration, modular development, responsive design, and local data storage.

---

## Features

### 🔍 Search Destinations
- Search for countries and cities.
- Instantly retrieve destination information.

### 🌎 Country Information
Display details such as:
- Capital city
- Population
- Currency
- Languages
- Region

### 🚩 Country Flag
- Display the official flag of the selected country.

### ☀️ Weather Information
- Show current weather conditions for the selected destination.

### 📸 Destination Gallery
- Display beautiful travel photos related to the searched destination.

### ❤️ Favorites
- Save favorite destinations.
- View favorites anytime.

### 📝 Travel Notes
- Create and store personal travel plans and notes.

### 🕒 Recent Searches
- Keep track of recently viewed destinations.

---

## Technologies Used

### Front-End
- HTML5
- CSS3
- JavaScript (ES Modules)

### APIs
#### REST Countries API
Provides:
- Country details
- Flags
- Population
- Languages
- Currency information

The current REST Countries v5 API requires a bearer API key for live searches. Add it under **API Setup**; it is stored only in this browser. Featured destinations include local details and work without a key.

Website:
https://restcountries.com

#### Unsplash API
Provides:
- Destination images
- Travel photography

Website:
https://unsplash.com/developers

### Local Storage
Used to save:
- Favorite destinations
- Travel notes
- Recent searches

---

## Project Structure (MVC Architecture)

```text
travel-planner/
│
├── index.html
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── styles/
│       ├── main.css
│       ├── responsive.css
│       └── variables.css
│
├── src/
│
│   ├── models/
│   │   ├── countryModel.js
│   │   ├── weatherModel.js
│   │   ├── favoritesModel.js
│   │   ├── notesModel.js
│   │   └── storageModel.js
│   │
│   ├── views/
│   │   ├── searchView.js
│   │   ├── countryView.js
│   │   ├── weatherView.js
│   │   ├── favoritesView.js
│   │   ├── notesView.js
│   │   └── uiView.js
│   │
│   ├── controllers/
│   │   ├── searchController.js
│   │   ├── countryController.js
│   │   ├── weatherController.js
│   │   ├── favoritesController.js
│   │   └── notesController.js
│   │
│   ├── services/
│   │   ├── countriesAPI.js
│   │   ├── imagesAPI.js
│   │   └── weatherAPI.js
│   │
│   ├── utils/
│   │   ├── helpers.js
│   │   ├── constants.js
│   │   └── storage.js
│   │
│   └── main.js
│
├── README.md
└── package.json
```

### Folder Responsibilities

#### Models
The Models manage application data and business logic.

Examples:
- countryModel.js
- weatherModel.js
- favoritesModel.js
- notesModel.js

#### Views
The Views are responsible for displaying information to the user and updating the interface.

Examples:
- countryView.js
- weatherView.js
- favoritesView.js
- notesView.js

#### Controllers
Controllers act as the bridge between Models and Views. They receive user actions, retrieve data, and update the interface.

Examples:
- searchController.js
- weatherController.js
- favoritesController.js

#### Services
Services are responsible for communicating with external APIs.

Examples:
- REST Countries API
- Unsplash API
- OpenWeather API

#### Utils
Utility functions shared across the application.

Examples:
- Local Storage functions
- Constants
- Formatting helpers

---

### MVC Flow

```text
User Action
     ↓
Controller
     ↓
Model ↔ API Service
     ↓
View
     ↓
Updated User Interface
```

Example:

1. User searches for "Japan".
2. searchController.js receives the request.
3. countryModel.js requests country data.
4. countriesAPI.js calls the REST Countries API.
5. countryView.js displays the country information.
6. weatherView.js displays weather data.
7. favoritesView.js allows the user to save the destination.
```
```

---

## Design System

### Colors

| Purpose | Color |
|----------|-----------|
| Primary | #2563EB |
| Secondary | #0EA5E9 |
| Accent | #F59E0B |
| Background | #F8FAFC |

### Typography

#### Headings
- Poppins

#### Body Text
- Open Sans

---

## Application Layout

### Mobile View
- Header
- Search Bar
- Destination Image
- Country Information
- Weather Information
- Favorites Button
- Travel Notes Section
- Footer

### Desktop View
- Header & Navigation
- Search Section
- Destination Gallery
- Country Information Panel
- Weather Panel
- Favorites Section
- Travel Notes Section
- Footer

---

## User Stories

As a traveler, I want to search for a destination so that I can learn more about it.

As a traveler, I want to view destination photos so that I can see what the place looks like.

As a traveler, I want to check the weather so that I can plan my trip better.

As a traveler, I want to save destinations to my favorites list so that I can easily revisit them later.

As a traveler, I want to create travel notes so that I can organize my travel plans.

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/morelyannick/final-project.git
```

2. Open the project folder:

```bash
cd final-project
npm install
```

3. Start the development server:

```bash
npm run dev
```

During development, Vite proxies REST Countries v5 requests through `/api/countries` to avoid browser CORS restrictions. This proxy is development-only; a deployed site that encounters the same CORS restriction needs a server-side proxy.

4. Open the application and select **API Setup** in the header.
5. Add a REST Countries API key for live destination searches, and optionally enter Unsplash and OpenWeather API keys for photos and weather. These values are stored only in browser Local Storage. REST Countries keys are available from https://restcountries.com/sign-up.

## Project Commands

```bash
npm run dev    # Start the development server
npm run build  # Build for Render/root deployment
npm run build:gh # Build for GitHub Pages under /final-project/
npm test       # Run the test suite once
npm run lint   # Check application source with ESLint
```

Deploy the contents of `dist/`; both builds include the app and API documentation pages. `npm run build` uses `/` for Render, while `npm run build:gh` uses `/final-project/` for GitHub Pages.

`npm link` is a separate npm command for linking a package into another local project. This application does not need it to run, and `npm run link` is not a configured project command.

Open the interactive Swagger UI at `http://localhost:5173/api-docs.html` while the development server is running. The OpenAPI specification is in `public/docs/openapi.json`.

---

## Development Timeline

### Week 5
- Create repository
- Build project structure
- Test APIs
- Design layout and navigation

### Week 6
- Implement search functionality
- Connect APIs
- Create destination cards
- Add favorites feature

### Week 7
- Complete travel notes feature
- Improve responsiveness
- Add animations
- Test application
- Fix bugs
- Deploy final project

---

## Challenges

Some of the major challenges of this project include:

- Integrating multiple APIs
- Handling asynchronous JavaScript requests
- Organizing code using ES modules
- Managing Local Storage efficiently
- Creating a responsive design for mobile and desktop users

---

## Future Improvements

- User authentication
- Interactive maps
- Travel budget calculator
- Trip sharing functionality
- Multi-language support
- 7-day weather forecast
- Dark mode

---

## Author

**Teddy Yannick Morel Guei**

WDD330 Final Project

Travel Planner & Destination Explorer