async function loadPageInfo() {

    // Get active tab
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    // Current URL
    document.getElementById("pageURL").textContent = tab.url || "Not Available";

    // Current Title
    document.getElementById("pageTitle").textContent = tab.title || "Not Available";

    // Platform
    let platform = "Unknown";

    if (tab.url.includes("facebook.com")) {
        platform = "Facebook";
    }
    else if (tab.url.includes("youtube.com")) {
        platform = "YouTube";
    }
    else if (tab.url.includes("linkedin.com")) {
        platform = "LinkedIn";
    }
    else if (tab.url.includes("instagram.com")) {
        platform = "Instagram";
    }
    else if (tab.url.includes("tiktok.com")) {
        platform = "TikTok";
    }

    document.getElementById("platform").textContent = platform;

    // Supported Platforms
    const supportedPlatforms = [
        "facebook.com",
        "youtube.com",
        "linkedin.com",
        "instagram.com",
        "tiktok.com"
    ];

    const isSupported = supportedPlatforms.some(site =>
        tab.url.includes(site)
    );

    const status = document.getElementById("status");

    if (isSupported) {
        status.textContent = "Supported ✅";
        status.style.color = "#22c55e";
    } else {
        status.textContent = "Not Supported ❌";
        status.style.color = "#ef4444";
    }
    chrome.tabs.sendMessage(
    tab.id,
    {
        action: "getVisibleText"
    },
    (response) => {

        if (chrome.runtime.lastError) {

            console.log(chrome.runtime.lastError.message);

            return;

        }

        if (response) {

            document.getElementById("visibleText").value = response.text;

        }

    }
);

// Get visible text
chrome.tabs.sendMessage(
    tab.id,
    {
        action: "getVisibleText"
    },
    (response) => {

        if (chrome.runtime.lastError) {

            console.log(chrome.runtime.lastError.message);

            return;

        }

        if (response) {

            document.getElementById("visibleText").value = response.text;

        }

    }
);

// Decide current analyzer

let analyzer = "None";

switch (platform) {

    case "Facebook":
        analyzer = "Facebook Analyzer";
        break;

    case "YouTube":
        analyzer = "YouTube Analyzer";
        break;

    case "LinkedIn":
        analyzer = "LinkedIn Analyzer";
        break;

    case "Instagram":
        analyzer = "Instagram Analyzer";
        break;

    case "TikTok":
        analyzer = "TikTok Analyzer";
        break;

}

document.getElementById("currentAnalyzer").textContent = analyzer;

document.getElementById("extensionState").textContent = "Ready ✅";
}


loadPageInfo();

console.log("Popup Ready");