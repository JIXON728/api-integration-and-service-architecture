import axios from 'axios';

/**
 * @param {string} regionCode
 * @returns {Promise<Array>} 
 */
export async function fetchHighEngagementVideos(regionCode = 'MX') {
    const apiKey = process.env.YOUTUBE_API_KEY;

    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=${regionCode}&maxResults=15&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        if (response.status !== 200) {
            throw new Error(`YouTube API responded with an unexpected status: ${response.status}`);
        }

        const rawVideos = response.data.items;
        const processedVideos = rawVideos.map(video => {
            const views = parseInt(video.statistics.viewCount || 0, 10);
            const likes = parseInt(video.statistics.likeCount || 0, 10);
            const engagementRatio = views > 0 ? ((likes / views) * 100).toFixed(2) : 0;

            return {
                title: video.snippet.title,
                channel: video.snippet.channelTitle,
                viewCount: views,
                likeCount: likes,
                engagementRate: `${engagementRatio}%`
            };
        });
        return processedVideos.sort((a, b) => parseFloat(b.engagementRate) - parseFloat(a.engagementRate));

    } catch (error) {
        console.error('[YouTubeService Error]: Internal extraction sequence failed.');
        if (error.response) {
            throw new Error(`Google API Rejection: ${error.response.data.error.message}`);
        }
        throw error;
    }
}