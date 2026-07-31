const weatherForm = document.getElementById("enterCity")
const cityInput = document.getElementById("cityInput")
const sucessCard = document.getElementById("sucessCard")
const landingCard = document.getElementById("landingCard")
const errorCard = document.getElementById("errorCard")
const ethopiaMap = document.getElementById("local")
const localDate = document.getElementById("localDate")
const degree = document.getElementById("degree")
const wind = document.getElementById("wind")
const myPressure = document.getElementById("pressure")
const myHumudity = document.getElementById("humudity")
const heading = document.getElementById("heading")
const headImg = document.getElementById("headImg")
const button = document.getElementById("finalButton")
const animation = document.getElementById("searching...")
const sidebar = document.getElementById("navigation")
const hamburger = document.getElementById("hamburger")


const apiKey = "e07c53957a95b7060f9eee978ab25426"
const world = {
    "addis ababa":{ lat: 9.0358, lon: 38.7525 },
    "hawassa":{ lat: 7.0500, lon: 38.4667 },
    "adama":{ lat: 8.5500, lon: 39.2667 },
    "dire dawa":{ lat: 9.5833, lon: 41.8667 },
    "bahir dar":{ lat: 11.5850, lon: 37.3900 },
    "mekelle": { lat: 13.4967, lon: 39.4753 },
    "gondar": { lat: 12.6030, lon: 37.4521 },
    "jimma": { lat: 7.6736, lon: 36.8344 },
    "harar": { lat: 9.3149, lon: 42.1167 },
    "dessie": { lat: 11.1333, lon: 39.6333 }
}
weatherForm.addEventListener("submit" , async event => {
    event.preventDefault()
    animation.style.display = "block"
    const myCity = cityInput.value.toLowerCase().trim()
    
    if(world[myCity]){
        const lat = world[myCity].lat
        const lon = world[myCity].lon
        try {
            const weatherData = await getWeatherData(lat, lon)
            animation.style.display = "none"
            displayWeatherInfo(weatherData)
        } catch(error){
            landingCard.style.display = "none"
            errorCard.style.display = "block"
        }
    }
    else{

        setTimeout(() => {
            sucessCard.style.display = "none"
            errorCard.style.display = "block"
            animation.style.display = "none"
            landingCard.style.display = "none"
        }, 2000);
    }
})
async function getWeatherData(lat,lon){
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl)
    if(!response.ok){
        throw new Error("Could not fetch data")
    }
    return await response.json()
}

let currentTemp = null
let isCelsius = true

degree.addEventListener("click", () => {
    isCelsius = !isCelsius
    updateDegreeDisplay()
})

function updateDegreeDisplay(){
    if(currentTemp === null) return

    if(isCelsius){
        degree.textContent = `${currentTemp.toFixed(1)}°C`
    } else {
        degree.textContent = `${(currentTemp * (9/5) + 32).toFixed(1)}°F`
    }
}

function displayWeatherInfo(data){
    console.log(data)
    const date = new Date().toDateString()
    const {name, main:{temp, humidity, pressure}, weather: [{id, description}] , wind:{speed}} = data
    errorCard.style.display = "none"
    sucessCard.style.display = "block"
    landingCard.style.display = "none"

    ethopiaMap.textContent = name
    localDate.textContent = date
    currentTemp = temp
    updateDegreeDisplay()

    wind.textContent = `${(speed * 3.6).toFixed(1)} kmh`
    myHumudity.textContent = `${humidity}%`
    myPressure.textContent = `${pressure} hPA`
    heading.textContent = description.replace(/(^\w|\s+\w)/g, match => match.toUpperCase())
    getWeatherImage(id)

    


}
function getWeatherImage(weatherId){
    if(weatherId >= 200 && weatherId < 300){
        headImg.src = "storm.png"
    }
    if(weatherId >= 300 && weatherId < 600){
        headImg.src = "rainy-day.png"
    }
    if(weatherId >= 600 && weatherId < 700){
        headImg.src = "snow.png"
    }
    if(weatherId >= 700 && weatherId < 800){
        headImg.src = "windy.png"
    }
    if(weatherId >= 800){
        headImg.src = "sunny.png"
    }
}
hamburger.addEventListener("click", ()=>{
    sidebar.style.display = "block"
    sidebar.classList.add("open")
    sidebar.classList.remove("close")
})
landingCard.addEventListener("click", ()=>{
    sidebar.classList.add("close")
    sidebar.classList.remove("open")
})
sucessCard.addEventListener("click", ()=>{
    sidebar.classList.add("close")
    sidebar.classList.remove("open")
})
errorCard.addEventListener("click", ()=>{
    sidebar.classList.add("close")
    sidebar.classList.remove("open")
})

