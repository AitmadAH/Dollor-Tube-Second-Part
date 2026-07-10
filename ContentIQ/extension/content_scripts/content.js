// =====================================
// File: content.js
// Purpose: Main Content Script
// Author: Aitmad Ahmed
// Project: ContentIQ
// =====================================

console.log("✅ Content Script Loaded");

// Get visible text from page
function getVisibleText() {

    const text = document.body.innerText;

    return text.substring(0, 1000);

    function getVisibleText() {

    console.log("Visible Text Function Called");

    const text = document.body.innerText;

    console.log(text.substring(0,100));

    return text.substring(0,1000);
}

}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === "getVisibleText") {

        sendResponse({
            text: getVisibleText()
        });

    }

    return true;

});