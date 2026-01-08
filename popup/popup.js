const intervalInput = document.getElementById('interval');
const saveBtn = document.getElementById('saveBtn');
const stopBtn = document.getElementById('stopBtn');
const statusDiv = document.getElementById('status');

async function loadSettings() {
  try {
    const result = await chrome.storage.sync.get(['reminderInterval']);
    if (result.reminderInterval) {
      intervalInput.value = result.reminderInterval;
    }
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

function showStatus(message, isSuccess = true) {
  statusDiv.textContent = message;
  statusDiv.className = `status show ${isSuccess ? 'success' : 'error'}`;

  setTimeout(() => {
    statusDiv.classList.remove('show');
  }, 3000);
}

saveBtn.addEventListener('click', async () => {
  const intervalMinutes = parseInt(intervalInput.value, 10);

  if (isNaN(intervalMinutes) || intervalMinutes < 5) {
    showStatus('Please enter at least 5 minutes', false);
    return;
  }

  if (intervalMinutes > 180) {
    showStatus('Maximum interval is 180 minutes', false);
    return;
  }

  try {
    await chrome.storage.sync.set({ reminderInterval: intervalMinutes });

    chrome.runtime.sendMessage(
      {
        type: 'SET_REMINDER_INTERVAL',
        intervalMinutes: intervalMinutes
      },
      (response) => {
        if (response && response.success) {
          showStatus(`Reminder set for every ${intervalMinutes} minutes! 💧`, true);
        } else {
          showStatus('Failed to set reminder', false);
        }
      }
    );
  } catch (error) {
    console.error('Error saving settings:', error);
    showStatus('Error saving settings', false);
  }
});

stopBtn.addEventListener('click', async () => {
  try {
    chrome.runtime.sendMessage(
      { type: 'CLEAR_REMINDER' },
      (response) => {
        if (response && response.success) {
          showStatus('Reminders stopped', true);
        } else {
          showStatus('Failed to stop reminders', false);
        }
      }
    );
  } catch (error) {
    console.error('Error stopping reminders:', error);
    showStatus('Error stopping reminders', false);
  }
});

intervalInput.addEventListener('input', () => {
  const value = parseInt(intervalInput.value, 10);
  if (value < 5) {
    intervalInput.value = 5;
  } else if (value > 180) {
    intervalInput.value = 180;
  }
});

loadSettings();
