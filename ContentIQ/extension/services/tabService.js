// =========================================
// File: tabService.js
// Project: ContentIQ
// Purpose: Handle Chrome Tabs API
// =========================================

console.log("✅ Tab Service Loaded");

async function getCurrentTab() {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    return tab;

}