import { fetchCosmicRegistryData } from './nasaService.js';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    const trackingWindowDays = 5;
    
    console.log(`Opening connection channel to NASA Open Data Repository... Extracting historical registry timelines`);
    
    try {
        const registryDataset = await fetchCosmicRegistryData(trackingWindowDays);
        
        console.log('\n================================================================');
        console.log('DATABASES / OPEN DATA SCAN REPORT: NASA PLANETARY ARCHIVE');
        console.log('================================================================');
        console.log(`Evaluated Timeline Window:  ${trackingWindowDays} continuous entries`);
        console.log('Sorting Hierarchy:          By Documentation Density (Highest First)');
        console.log('================================================================\n');

        registryDataset.forEach((entry, index) => {
            console.log(`REGISTRY ENTRY #${index + 1}`);
            console.log(`Date:        ${entry.date}`);
            console.log(`Title:       "${entry.title}"`);
            console.log(`Format:      ${entry.mediaType.toUpperCase()}`);
            console.log(`Metrics:     ${entry.resourceDescriptionLength.toLocaleString()} characters (${entry.wordCount} words)`);
            console.log(`Source Url:  ${entry.accessUrl}`);
            console.log('----------------------------------------------------------------');
        });

    } catch (error) {
        console.log(`\nOpen Data Analytics Module Halted: ${error.message}`);
    }
}

main();