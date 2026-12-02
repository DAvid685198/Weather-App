# Weather App

A responsive multi-page weather application built using React. It allows users to check current weather information for different cities around the world.

## Features

- View current weather information for different cities.
- Select from multiple cities, including Kathmandu, London, Tokyo, New York, Sydney, and Dubai.
- Display temperature, humidity, and weather conditions.
- Switch between Celsius (°C) and Fahrenheit (°F).
- Save the selected temperature unit using Local Storage.
- Navigate between Home, About, and Contact pages without reloading the application.
- Responsive design for desktop and mobile devices.

## Technologies Used

- React JS
- Vite
- JavaScript
- React Router DOM
- HTML
- CSS
- OpenWeatherMap API
- Browser Local Storage

## API Used

This application uses the OpenWeatherMap Current Weather API to retrieve live weather information.

Website: https://openweathermap.org/api

## Installation and Setup

1. Clone or download this project.
2. Open the project folder in VS Code.
3. Open the terminal and install the dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root directory.
5. Add your OpenWeatherMap API key:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the local URL displayed in the terminal.

## Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Notes

- You need your own OpenWeatherMap API key to retrieve weather information.
- Keep your API key private. Do not upload your `.env` file to GitHub.
- The Contact page currently provides a front-end form and does not send messages to a server.

## Author

Developed as a React JS coursework project.