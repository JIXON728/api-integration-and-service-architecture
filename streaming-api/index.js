import { fetchHighEngagementVideos } from './youtubeService.js';
import dotenv from 'dotenv';

dotenv.config();

async function runApplication() {
    console.log('Initializing Streaming Analysis Engine...');
    
    try {
        const topVideos = await fetchHighEngagementVideos('MX');
        
        console.log('\n======================================================');
        console.log('CURATED YOUTUBE ENGAGEMENT REPORT (Highest Ratio First)');
        console.log('======================================================\n');

        topVideos.forEach((video, index) => {
            console.log(`${index + 1}. "${video.title}"`);
            console.log(`  Channel: ${video.channel}`);
            console.log(`  Views:   ${video.viewCount.toLocaleString()}`);
            console.log(`  Likes:   ${video.likeCount.toLocaleString()}`);
            console.log(`  Ratio:   ${video.engagementRate} active engagement`);
            console.log('------------------------------------------------------');
        });

    } catch (error) {
        console.log(`\n Application Execution Halted: ${error.message}`);
    }
}

runApplication();