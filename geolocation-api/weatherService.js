import axios from 'axios';

export async function fetchProcessedWeatherData(city = 'Tepic') {
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await axios.get(url);

        if (response.status !== 200) {
            throw new Error(`Weather system responded with status code: ${response.status}`);
        }

        const data = response.data;
        const tempSpread = parseFloat((data.main.temp_max - data.main.temp_min).toFixed(2));
        const visibilityKm = parseFloat((data.visibility / 1000).toFixed(1));
        
        let comfortRating = 'Moderate';
        if (data.main.temp > 28) {
            comfortRating = 'Warm Environment';
        } else if (data.main.temp < 15) {
            comfortRating = 'Cool Environment';
        }

        return {
            locationName: data.name,
            country: data.sys.country,
            coordinates: {
                longitude: data.coord.lon,
                latitude: data.coord.lat
            },
            metrics: {
                currentTemperature: `${data.main.temp}°C`,
                thermalSpread: `${tempSpread}°C`,
                humidityLevel: `${data.main.humidity}%`,
                barometricPressure: `${data.main.pressure} hPa`,
                atmosphericVisibility: `${visibilityKm} km`
            },
            classification: comfortRating
        };

    } catch (error) {
        if (error.response) {
            throw new Error(`Weather Engine Rejection: ${error.response.status} - ${error.response.data.message}`);
        }
        throw error;
    }
}