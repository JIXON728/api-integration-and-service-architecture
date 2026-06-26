import axios from 'axios';

export async function analyzeSocialTrends() {
    const url = 'https://mastodon.social/api/v1/trends/statuses';

    try {
        const response = await axios.get(url);

        if (response.status !== 200) {
            throw new Error(`Mastodon API responded with status code: ${response.status}`);
        }

        const statuses = response.data;

        if (!statuses || statuses.length === 0) {
            throw new Error('No public social metrics found.');
        }

        const totalReblogs = statuses.reduce((sum, item) => sum + item.reblogs_count, 0);
        const averageReblogs = Math.round(totalReblogs / statuses.length);

        const viralPosts = statuses
            .map(item => ({
                content: item.content.replace(/<[^>]*>/g, '').trim(), 
                author: item.account.username,
                reblogs: item.reblogs_count,
                favourites: item.favourites_count,
                url: item.url,
                performanceRatio: (item.reblogs_count / (averageReblogs || 1)).toFixed(1)
            }))
            .filter(post => post.reblogs >= averageReblogs * 1.2)
            .sort((a, b) => b.reblogs - a.reblogs);

        return {
            platform: 'Mastodon Social',
            sampleSize: statuses.length,
            feedAverageReblogs: averageReblogs,
            outliersDetected: viralPosts.length,
            trendingData: viralPosts
        };

    } catch (error) {
        if (error.response) {
            throw new Error(`Social Engine Rejection: ${error.response.status} - ${error.response.statusText}`);
        }
        throw error;
    }
}