/**
 * E-Typer Popup Logic
 * Handles loading, validating, and saving user configuration to chrome.storage.sync
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const emailInput = document.getElementById('email-input');
  const triggerInput = document.getElementById('trigger-input');
  const enabledToggle = document.getElementById('enabled-toggle');
  const demoInput = document.getElementById('demo-input');
  const settingsForm = document.getElementById('settings-form');
  const statusMessage = document.getElementById('status-message');
  const emailGroup = emailInput.closest('.field-group');
  const triggerGroup = triggerInput.closest('.field-group');

  let currentSettings = {
    email: 'omar2343@gmail.com',
    trigger: 'o@',
    enabled: true
  };

  /**
   * Load saved settings from chrome.storage.sync on popup open
   */
  function loadSettings() {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(['email', 'trigger', 'enabled'], (items) => {
        if (items.email) {
          emailInput.value = items.email;
          currentSettings.email = items.email;
        } else {
          emailInput.value = currentSettings.email;
        }

        if (items.trigger) {
          triggerInput.value = items.trigger;
          currentSettings.trigger = items.trigger;
        } else {
          triggerInput.value = currentSettings.trigger;
        }

        if (typeof items.enabled !== 'undefined') {
          enabledToggle.checked = items.enabled;
          currentSettings.enabled = items.enabled;
        } else {
          enabledToggle.checked = currentSettings.enabled;
        }

        updateDemoPlaceholder();
      });
    } else {
      // Fallback for standalone preview
      emailInput.value = currentSettings.email;
      triggerInput.value = currentSettings.trigger;
      enabledToggle.checked = currentSettings.enabled;
      updateDemoPlaceholder();
    }
  }

  /**
   * Update the placeholder text inside the demo test field
   */
  function updateDemoPlaceholder() {
    const trigger = triggerInput.value.trim() || 'trigger';
    demoInput.placeholder = `Type "${trigger}" to test expansion...`;
  }

  /**
   * Validate Email Format
   */
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate Trigger Format
   */
  function validateTrigger(trigger) {
    return trigger.length > 0 && !/\s/.test(trigger);
  }

  /**
   * Real-time validation clear on input
   */
  emailInput.addEventListener('input', () => {
    emailGroup.classList.remove('has-error');
    updateDemoPlaceholder();
  });

  triggerInput.addEventListener('input', () => {
    triggerGroup.classList.remove('has-error');
    updateDemoPlaceholder();
  });

  /**
   * Enable/Disable Toggle live handler
   */
  enabledToggle.addEventListener('change', () => {
    const isEnabled = enabledToggle.checked;
    currentSettings.enabled = isEnabled;
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set({ enabled: isEnabled });
    }
  });

  /**
   * Handle Demo Input Live Expansion in Popup
   */
  demoInput.addEventListener('input', (e) => {
    if (!enabledToggle.checked) return;

    const typedVal = demoInput.value;
    const trigger = triggerInput.value.trim();
    const email = emailInput.value.trim();

    if (trigger && email && typedVal.endsWith(trigger)) {
      const updatedVal = typedVal.slice(0, -trigger.length) + email;
      demoInput.value = updatedVal;

      // Pulse highlight effect on demo input
      demoInput.style.borderColor = 'var(--accent-secondary)';
      setTimeout(() => {
        demoInput.style.borderColor = '';
      }, 400);
    }
  });

  /**
   * Handle Form Submission & Save
   */
  settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const trigger = triggerInput.value.trim();
    let isValid = true;

    // Validate Email
    if (!validateEmail(email)) {
      emailGroup.classList.add('has-error');
      isValid = false;
    } else {
      emailGroup.classList.remove('has-error');
    }

    // Validate Trigger
    if (!validateTrigger(trigger)) {
      triggerGroup.classList.add('has-error');
      isValid = false;
    } else {
      triggerGroup.classList.remove('has-error');
    }

    if (!isValid) return;

    const newSettings = {
      email: email,
      trigger: trigger,
      enabled: enabledToggle.checked
    };

    // Save to chrome.storage.sync
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set(newSettings, () => {
        showSuccessToast();
        currentSettings = newSettings;
      });
    } else {
      // Offline / Local fallback for dev testing
      showSuccessToast();
      currentSettings = newSettings;
    }
  });

  /**
   * Display visual toast notification on save
   */
  function showSuccessToast() {
    statusMessage.classList.remove('hidden');
    
    // Animate save button
    const saveBtn = document.getElementById('save-btn');
    const originalText = saveBtn.querySelector('.btn-text').textContent;
    saveBtn.querySelector('.btn-text').textContent = 'Saved!';
    
    setTimeout(() => {
      saveBtn.querySelector('.btn-text').textContent = originalText;
    }, 2000);

    setTimeout(() => {
      statusMessage.classList.add('hidden');
    }, 3000);
  }

  // Initialize
  loadSettings();
});
