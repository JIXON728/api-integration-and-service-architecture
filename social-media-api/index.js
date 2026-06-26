import { analyzeSocialTrends } from './mastodonService.js';

async function main() {
    console.log('Opening connection channel to Mastodon network... Analyzing global trending statuses');
    
    try {
        const report = await analyzeSocialTrends();
        
        console.log('\n================================================================');
        console.log(`SOCIAL MEDIA METRIC SCAN REPORT: ${report.platform.toUpperCase()}`);
        console.log('================================================================');
        console.log(`Evaluated Feed Items:  ${report.sampleSize} posts`);
        console.log(`Baseline Reblog Avg:   ${report.feedAverageReblogs} shares`);
        console.log(`Viral Spike Outliers:   ${report.outliersDetected} items detected`);
        console.log('================================================================\n');

        if (report.trendingData.length === 0) {
            console.log('No viral anomalies detected. The feed scores are currently stable and uniform.');
        } else {
            report.trendingData.forEach((post, index) => {
                console.log(`SPIKE EVENT #${index + 1}`);
                console.log(`Excerpt:    "${post.content.substring(0, 100)}..."`);
                console.log(`Author:     @${post.author}`);
                console.log(`Reblogs:    ${post.reblogs.toLocaleString()} (${post.performanceRatio}x higher than average!)`);
                console.log(`Favorites:  ${post.favourites.toLocaleString()}`);
                console.log(`Link:       ${post.url}`);
                console.log('----------------------------------------------------------------');
            });
        }

    } catch (error) {
        console.log(`\nSocial Media Monitoring Module Halted: ${error.message}`);
    }
}

main();