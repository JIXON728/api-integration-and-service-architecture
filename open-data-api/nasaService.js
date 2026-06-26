import axios from 'axios';

export async function fetchCosmicRegistryData(daysCount = 5) {
    const apiKey = process.env.NASA_API_KEY;
    
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - (daysCount - 1));

    const formatDate = (date) => date.toISOString().split('T')[0];
    
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&start_date=${formatDate(startDate)}&end_date=${formatDate(endDate)}`;

    try {
        const response = await axios.get(url);

        if (response.status !== 200) {
            throw new Error(`NASA Registry responded with status code: ${response.status}`);
        }

        const rawRecords = response.data;

        if (!Array.isArray(rawRecords)) {
            throw new Error('Invalid registry format received from data repository.');
        }

        const processedRecords = rawRecords.map(record => {
            const descriptionText = record.explanation || '';
            const totalWords = descriptionText.split(/\s+/).filter(Boolean).length;

            return {
                date: record.date,
                title: record.title,
                mediaType: record.media_type,
                resourceDescriptionLength: descriptionText.length,
                wordCount: totalWords,
                accessUrl: record.hdurl || record.url
            };
        });

        return processedRecords.sort((a, b) => b.resourceDescriptionLength - a.resourceDescriptionLength);

    } catch (error) {
        if (error.response) {
            throw new Error(`NASA Registry Rejection: ${error.response.status} - ${error.response.statusText}`);
        }
        throw error;
    }
}