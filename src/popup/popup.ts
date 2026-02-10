document.addEventListener('DOMContentLoaded', () => {
  const actionBtn = document.getElementById('action-btn');
  const statusDiv = document.getElementById('status');

  actionBtn?.addEventListener('click', async () => {
    statusDiv.textContent = 'Button clicked!';
    
    // Example: Query active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    console.log('Active tab:', tab);
    
    // Example: Send message to content script
    if (tab.id) {
      chrome.tabs.sendMessage(tab.id, { action: 'ping' }, (response) => {
        console.log('Response from content script:', response);
      });
    }
  });
});

// Listen for messages from background/content
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received in popup:', request);
  sendResponse({ received: true });
});
