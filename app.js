const apiUrl = "http://api.weatherapi.com/v1/current.json?key=d4d601ef73db48d99ad133005252508&q=";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let city = document.querySelector("input").value;
    let data =  await checkWeather(city);
    console.log(data);
    document.querySelector(".city").innerHTML = data.location.name;
    document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "℃";
    document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
    document.querySelector(".wind").innerHTML = data.current.wind_kph + " km/h";
    document.querySelector(".weather-icon").src = data.current.condition.icon;
    document.querySelector(".condition").innerHTML = data.current.condition.text;

    document.querySelector(".weather").style.display = "block";
});

async function checkWeather(city) {
    try {
        const res = await axios.get(apiUrl + city);
        return res.data;
    } catch (e) {
        console.log("error :", e);
        return [];
    }
}