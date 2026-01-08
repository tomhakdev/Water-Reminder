// Background Service Worker for Water Reminder Extension

const ALARM_NAME = 'water-reminder-alarm';

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    showWaterReminder();
  }
});

async function showWaterReminder() {
  try {
    const [activeTab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!activeTab || !activeTab.id) {
      console.log('No active tab found');
      return;
    }

    // Skip chrome:// and other restricted pages
    if (activeTab.url && (
      activeTab.url.startsWith('chrome://') ||
      activeTab.url.startsWith('chrome-extension://') ||
      activeTab.url.startsWith('edge://') ||
      activeTab.url.startsWith('about:')
    )) {
      console.log('Cannot inject into restricted page:', activeTab.url);
      return;
    }
    await chrome.scripting.executeScript({
      target: { tabId: activeTab.id },
      files: ['content/overlay.js']
    });

    console.log('Water reminder overlay injected into tab:', activeTab.id);
  } catch (error) {
    console.error('Error showing water reminder:', error);
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SET_REMINDER_INTERVAL') {
    const intervalMinutes = message.intervalMinutes;

    chrome.alarms.clear(ALARM_NAME, (wasCleared) => {
      if (wasCleared) {
        console.log('Existing alarm cleared');
      }

      chrome.alarms.create(ALARM_NAME, {
        periodInMinutes: intervalMinutes
      });

      console.log(`Water reminder alarm set for every ${intervalMinutes} minutes`);
      sendResponse({ success: true });
    });

    return true; 
  }

  if (message.type === 'CLEAR_REMINDER') {
    chrome.alarms.clear(ALARM_NAME, (wasCleared) => {
      console.log('Alarm cleared:', wasCleared);
      sendResponse({ success: true });
    });

    return true;
  }
});

chrome.runtime.onInstalled.addListener(async () => {
  console.log('Water Reminder Extension installed/updated');

  const result = await chrome.storage.sync.get(['reminderInterval']);

  if (result.reminderInterval) {
    chrome.alarms.create(ALARM_NAME, {
      periodInMinutes: result.reminderInterval
    });
    console.log(`Restored alarm with ${result.reminderInterval} minute interval`);
  }
});
