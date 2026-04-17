/**
 * Red Agent Background Service Worker
 * Handles 'isTrusted: true' events via Chrome Debugger.
 */

chrome.runtime.onInstalled.addListener(() => {
  console.log("Red Agent Service Worker Active.");
});

// Communication with backend
const BACKEND_URL = "http://localhost:3000";

// Simulation for debugger attachment
async function attachDebugger(tabId) {
  return new Promise((resolve) => {
    chrome.debugger.attach({ tabId }, "1.3", () => {
      console.log(`Attached to tab ${tabId}`);
      resolve(true);
    });
  });
}

async function executeClick(tabId, x, y) {
  await attachDebugger(tabId);
  
  // Real mouse movement is sequential in the debugger
  chrome.debugger.sendCommand({ tabId }, "Input.dispatchMouseEvent", {
    type: "mousePressed",
    x,
    y,
    button: "left",
    clickCount: 1,
  });

  chrome.debugger.sendCommand({ tabId }, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x,
    y,
    button: "left",
    clickCount: 1,
  });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "EXECUTE_ACTION") {
    const { action, tabId } = message;
    if (action.type === "click") {
       executeClick(tabId, action.coords.x, action.coords.y);
    }
  }
});
