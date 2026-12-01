const axios = require("axios");

const YOUTUBE_API_URL =
    "https://www.googleapis.com/youtube/v3/search";


// ======================================================
// SEARCH YOUTUBE VIDEOS
// ======================================================

const searchYouTubeVideos = async (skill, maxResults = 5) => {

    try {

        if (!process.env.YOUTUBE_API_KEY) {
            throw new Error("YOUTUBE_API_KEY is missing in .env");
        }

        if (!skill || !skill.trim()) {
            return [];
        }


        const response = await axios.get(YOUTUBE_API_URL, {

            params: {

                key: process.env.YOUTUBE_API_KEY,

                part: "snippet",

                q: `${skill} tutorial for beginners`,

                type: "video",

                maxResults: Math.min(maxResults, 10),

                videoEmbeddable: "true",

                relevanceLanguage: "en",

                regionCode: "IN",

                safeSearch: "strict"

            },

            timeout: 15000

        });


        const items = response.data.items || [];


        return items

            .filter(item => item.id?.videoId)

            .map(item => {

                const videoId = item.id.videoId;

                return {

                    title: item.snippet.title,

                    platform: "YouTube",

                    videoId,

                    url: `https://www.youtube.com/watch?v=${videoId}`,

                    embedUrl: `https://www.youtube.com/embed/${videoId}`,

                    thumbnail:
                        item.snippet.thumbnails?.high?.url ||
                        item.snippet.thumbnails?.medium?.url ||
                        item.snippet.thumbnails?.default?.url ||
                        "",

                    channelTitle: item.snippet.channelTitle,

                    skill,

                    duration: "",

                    level: "Beginner"

                };

            });


    } catch (error) {

        console.error(

            "YouTube API Error:",

            error.response?.data || error.message

        );

        return [];

    }

};


// ======================================================
// EXPORT
// ======================================================

module.exports = {
    searchYouTubeVideos
};