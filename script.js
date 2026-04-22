const apiKey = "3f5f9bcd4ad900db155ad811a1868a57";

const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("weatherResult");
const historyList = document.getElementById("history");

console.log("Script started");

// Button click
button.addEventListener("click", () => {
    const city = input.value;
    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
    saveCity(city);
});


// Async function using fetch
async function getWeather(city){

    console.log("Fetching weather...");

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if(data.cod !== 200){
            result.innerHTML = "City not found!";
            return;
        }

        console.log("Weather data received");

        result.innerHTML =
        `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Condition: ${data.weather[0].main}</p>
        `;

    }
    catch(error){

        console.log("Error occurred:", error);
        result.innerHTML = "Network error. Please try again.";

    }

    console.log("Fetch function finished");
}


// Local Storage Save
function saveCity(city){

    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    if(!cities.includes(city)){
        cities.push(city);
    }

    localStorage.setItem("cities", JSON.stringify(cities));

    showHistory();
}


// Load history
function showHistory(){

    historyList.innerHTML = "";

    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city => {

        const li = document.createElement("li");

        li.textContent = city;

        li.onclick = () => {
            getWeather(city);
        };

        historyList.appendChild(li);

    });
}


// Example of .then() / .catch()
function testPromise(){

    fetch("https://jsonplaceholder.typicode.com/posts/1")

    .then(res => res.json())

    .then(data => console.log("Promise example:", data))

    .catch(err => console.log("Promise error:", err));

}

testPromise();

showHistory();

console.log("Script finished");