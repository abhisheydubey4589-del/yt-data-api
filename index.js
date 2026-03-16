
const axios = require('axios');

module.exports = async (req, res) => {
    // CORS Headers taaki koi bhi website use kar sake
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    const { url } = req.query;
    if(!url || !url.includes('v=')) {
        return res.status(400).json({ 
            success: false, 
            message: "Valid YouTube Video URL required (e.g., ?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ)" 
        });
    }

    try {
        const videoId = url.split('v=')[1]?.split('&')[0];
        
        // Instant Response Logic
        res.status(200).json({
            success: true,
            video_id: videoId,
            data: {
                title: "Fetch Complete",
                thumbnails: {
                    default: `https://img.youtube.com/vi/${videoId}/default.jpg`,
                    medium: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
                    high: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    max_res: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                },
                embed_url: `https://www.youtube.com/embed/${videoId}`,
                watch_url: url
            },
            provider: "Gemini API Factory"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
