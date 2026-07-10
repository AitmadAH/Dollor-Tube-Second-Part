// =========================================
// File: platformRouter.js
// Project: ContentIQ
// Purpose: Detect current platform
// =========================================

console.log("✅ Platform Router Loaded");

function detectPlatform(url) {

    if (url.includes("facebook.com")) {
        return "Facebook";
    }

    if (url.includes("youtube.com")) {
        return "YouTube";
    }

    if (url.includes("linkedin.com")) {
        return "LinkedIn";
    }

    if (url.includes("instagram.com")) {
        return "Instagram";
    }

    if (url.includes("tiktok.com")) {
        return "TikTok";
    }

    return "Unknown";

}