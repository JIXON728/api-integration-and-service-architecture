import { fetchProcessedWeatherData } from './weatherService.js';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    const targetCity = 'Tepic';
    
    console.log(`Opening connection channel to OpenWeatherMap... Extracting geographic telemetry for ${targetCity}`);
    
    try {
        const weatherReport = await fetchProcessedWeatherData(targetCity);
        
        console.log('\n================================================================');
        console.log('GEOLOCATION / METEOROLOGICAL SCAN REPORT');
        console.log('================================================================');
        console.log(`Target Location:       ${weatherReport.locationName}, ${weatherReport.country}`);
        console.log(`Coordinates Axis:      Lat: ${weatherReport.coordinates.latitude} / Lon: ${weatherReport.coordinates.longitude}`);
        console.log(`Environment Index:     ${weatherReport.classification}`);
        console.log('================================================================\n');

        console.log(`Current Reading:       ${weatherReport.metrics.currentTemperature}`);
        console.log(`Diurnal Spread:        ${weatherReport.metrics.thermalSpread}`);
        console.log(`Humidity Level:        ${weatherReport.metrics.humidityLevel}`);
        console.log(`Barometric Pressure:   ${weatherReport.metrics.barometricPressure}`);
        console.log(`Visual Range:          ${weatherReport.metrics.atmosphericVisibility}`);
        console.log('----------------------------------------------------------------');

    } catch (error) {
        console.log(`\nGeolocation Analytics Module Halted: ${error.message}`);
    }
}

main();