(function() {
  'use strict';

  const OVERLAY_ID = 'water-reminder-overlay-popup';
  if (document.getElementById(OVERLAY_ID)) {
    console.log('Water reminder overlay already exists');
    return;
  }
  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;

  const content = document.createElement('div');
  content.className = 'water-reminder-content';

  const message = document.createElement('div');
  message.className = 'water-reminder-message';
  message.innerHTML = '<span class="icon">💧</span> Time to drink water!';

  const dismissBtn = document.createElement('button');
  dismissBtn.className = 'water-reminder-dismiss';
  dismissBtn.innerHTML = '❌';
  dismissBtn.setAttribute('aria-label', 'Dismiss');
  dismissBtn.title = 'Dismiss';

  content.appendChild(message);
  content.appendChild(dismissBtn);
  overlay.appendChild(content);

  const style = document.createElement('style');
  style.textContent = `
    #water-reminder-overlay-popup {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 2147483647;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
      pointer-events: auto;
      animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }

    @keyframes slideInRight {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }

    @keyframes fadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }

    .water-reminder-content {
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      color: white;
      padding: 16px 20px;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 280px;
      max-width: 350px;
      position: relative;
    }

    .water-reminder-message {
      flex: 1;
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      line-height: 1.4;
    }

    .water-reminder-message .icon {
      font-size: 24px;
      display: inline-block;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }

    .water-reminder-dismiss {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      border-radius: 6px;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
      flex-shrink: 0;
      padding: 0;
      line-height: 1;
    }

    .water-reminder-dismiss:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.1);
    }

    .water-reminder-dismiss:active {
      transform: scale(0.95);
    }

    /* Responsive adjustments */
    @media (max-width: 480px) {
      #water-reminder-overlay-popup {
        right: 10px;
        top: 10px;
      }

      .water-reminder-content {
        min-width: 240px;
        padding: 14px 16px;
      }

      .water-reminder-message {
        font-size: 14px;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(overlay);

  const autoDismissTimeout = setTimeout(() => {
    removeOverlay(true);
  }, 5000);

  function removeOverlay(animated = false) {
    if (animated) {
      overlay.style.animation = 'slideOutRight 0.3s ease-out forwards';
      setTimeout(() => {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        if (style && style.parentNode) {
          style.parentNode.removeChild(style);
        }
      }, 300);
    } else {
      if (overlay && overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      if (style && style.parentNode) {
        style.parentNode.removeChild(style);
      }
    }

    clearTimeout(autoDismissTimeout);
  }

  dismissBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    removeOverlay(true);
  });

  console.log('Water reminder overlay injected');
})();
