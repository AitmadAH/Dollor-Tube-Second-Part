// Runs when extension is installed
chrome.runtime.onInstalled.addListener(() => {

    console.log("✅ ContentIQ Installed Successfully");

});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === "openSidePanel") {

        // Get current active tab
        chrome.tabs.query(
            {
                active: true,
                currentWindow: true
            },
            (tabs) => {

                // Open the side panel for current tab
                chrome.sidePanel.open({
                    tabId: tabs[0].id
                });

            }
        );

    }

});