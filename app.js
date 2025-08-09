let lastCity = null;





document.getElementById("searchBtn").addEventListener("click", () => {
    const location = document.getElementById("locationInput").value.trim();
    if (!location) {
        alert("Please enter a location!");
        return;
    }
    lastCity = location;
    getWeather(location);
});

document.getElementById("refreshBtn").addEventListener("click", () => {
    document.getElementById("locationInput").value="";
    lastCity=null;

   // if (lastCity) {
        /// getWeather(lastCity);

         ///////////////console.log(lastCity)
    }
        );

async function getWeather(city) {
    const apiKey = "3a1432dcb35d43d29fd134842250908";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();
        displayWeather(data);
        document.getElementById("refreshBtn").classList.remove("hidden");
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}

function displayWeather(data) {
    const weatherDiv = document.getElementById("weatherResult");
    weatherDiv.innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
        <p style="font-size:1.5rem;">🌡 ${data.current.temp_c}°C</p>
        <p>${data.current.condition.text}</p>
    `;

console.log(data.current.condition.icon)
}