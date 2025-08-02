const weatherData = {
    'london': {
        name: 'London',
        country: 'UK',
        temp: 18,
        condition: 'Partly Cloudy',
        feelsLike: 16,
        humidity: 65,
        windSpeed: 3.2,
        pressure: 1013,
        icon: '⛅'
    },
    'new york': {
        name: 'New York',
        country: 'USA',
        temp: 22,
        condition: 'Sunny',
        feelsLike: 25,
        humidity: 45,
        windSpeed: 2.8,
        pressure: 1015,
        icon: '☀️'
    },
    'tokyo': {
        name: 'Tokyo',
        country: 'Japan',
        temp: 26,
        condition: 'Clear Sky',
        feelsLike: 28,
        humidity: 70,
        windSpeed: 1.5,
        pressure: 1018,
        icon: '🌤️'
    },
    'paris': {
        name: 'Paris',
        country: 'France',
        temp: 20,
        condition: 'Light Rain',
        feelsLike: 18,
        humidity: 80,
        windSpeed: 4.1,
        pressure: 1008,
        icon: '🌧️'
    },
    'mumbai': {
        name: 'Mumbai',
        country: 'India',
        temp: 32,
        condition: 'Hot and Humid',
        feelsLike: 38,
        humidity: 85,
        windSpeed: 2.3,
        pressure: 1005,
        icon: '🌡️'
    },
    'sydney': {
        name: 'Sydney',
        country: 'Australia',
        temp: 24,
        condition: 'Partly Sunny',
        feelsLike: 26,
        humidity: 55,
        windSpeed: 3.7,
        pressure: 1020,
        icon: '🌞'
    },
    'berlin': {
        name: 'Berlin',
        country: 'Germany',
        temp: 15,
        condition: 'Overcast',
        feelsLike: 13,
        humidity: 75,
        windSpeed: 2.9,
        pressure: 1012,
        icon: '☁️'
    },
    'moscow': {
        name: 'Moscow',
        country: 'Russia',
        temp: 8,
        condition: 'Snow',
        feelsLike: 4,
        humidity: 90,
        windSpeed: 4.5,
        pressure: 1002,
        icon: '❄️'
    },
    'cairo': {
        name: 'Cairo',
        country: 'Egypt',
        temp: 35,
        condition: 'Very Hot',
        feelsLike: 40,
        humidity: 25,
        windSpeed: 1.8,
        pressure: 1010,
        icon: '🔥'
    },
    'bangkok': {
        name: 'Bangkok',
        country: 'Thailand',
        temp: 30,
        condition: 'Thunderstorm',
        feelsLike: 35,
        humidity: 88,
        windSpeed: 3.1,
        pressure: 1006,
        icon: '⛈️'
    }
};

// Get DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');

// Weather display elements
const cityName = document.getElementById('cityName');
const temp = document.getElementById('temp');
const condition = document.getElementById('condition');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const weatherIcon = document.getElementById('weatherIcon');

// Event listeners
searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Main function to get weather
function getWeather() {
    const city = cityInput.value.trim().toLowerCase();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    // Check if city exists in our data
    if (weatherData[city]) {
        displayWeather(weatherData[city]);
    } else {
        showError('City not found! Try: London, New York, Tokyo, Paris, Mumbai, Sydney');
    }
}

// Display weather data
function displayWeather(data) {
    hideAllMessages();

    cityName.textContent = `${data.name}, ${data.country}`;
    temp.textContent = data.temp;
    condition.textContent = data.condition;
    feelsLike.textContent = data.feelsLike;
    humidity.textContent = data.humidity;
    windSpeed.textContent = data.windSpeed;
    pressure.textContent = data.pressure;
    weatherIcon.textContent = data.icon;

    weatherResult.style.display = 'block';
}

// Show error message
function showError(message) {
    hideAllMessages();
    errorMessage.querySelector('p').textContent = message;
    errorMessage.style.display = 'block';
}

// Hide all messages
function hideAllMessages() {
    weatherResult.style.display = 'none';
    errorMessage.style.display = 'none';
}

// Auto-focus on input when page loads
window.addEventListener('load', function() {
    cityInput.focus();
});