// =========================================
// File: analyzerManager.js
// Project: ContentIQ
// Purpose: Select the correct analyzer
// Author: Aitmad Ahmed
// =========================================

console.log("✅ Analyzer Manager Loaded");

function getAnalyzer(platform) {

    switch (platform) {

        case "Facebook":
            return "facebook";

        case "YouTube":
            return "youtube";

        case "LinkedIn":
            return "linkedin";

        case "Instagram":
            return "instagram";

        case "TikTok":
            return "tiktok";

        default:
            return null;

    }

}