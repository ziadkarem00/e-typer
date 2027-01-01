/**
 * E-Typer Content Script
 * Privacy-first, lightweight auto-expansion engine for email trigger replacements.
 */

(function () {
  'use strict';

  // Ignore re-entrant input events dispatched by this extension.
  let dispatchingFrameworkEvents = false;

  // State
  let config = {
    email: '',
    trigger: '',
    enabled: true
  };

  /**
   * Load initial configuration from chrome.storage.sync
   */
  function loadConfig() {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(['email', 'trigger', 'enabled'], (items) => {
        if (items.email) config.email = items.email;
        if (items.trigger) config.trigger = items.trigger;
        if (typeof items.enabled !== 'undefined') config.enabled = items.enabled;
      });
    }
  }

  /**
   * Listen for live settings changes from popup
   */
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, namespace) => {
      if (namespace === 'sync') {
        if (changes.email) config.email = changes.email.newValue;
        if (changes.trigger) config.trigger = changes.trigger.newValue;
        if (changes.enabled) config.enabled = changes.enabled.newValue;
      }
    });
  }

  /**
   * Check if element is a supported input or textarea
   */
  function isStandardInputElement(el) {
    if (!el) return false;
    const tagName = el.tagName ? el.tagName.toLowerCase() : '';
    if (tagName === 'textarea') return true;
    if (tagName === 'input') {
      const type = (el.type || 'text').toLowerCase();
      const unsupported = ['password', 'file', 'checkbox', 'radio', 'button', 'submit', 'reset', 'image', 'color', 'range', 'hidden'];
      return !unsupported.includes(type);
    }
    return false;
  }

  /**
   * Check if element is contentEditable
   */
  function isContentEditableElement(el) {
    if (!el) return false;
    return el.isContentEditable || el.getAttribute('contenteditable') === 'true';
  }

  /**
   * Handle text replacement in standard <input> and <textarea> elements
   */
  function handleStandardInput(target) {
    const trigger = config.trigger;
    const email = config.email;

    if (!trigger || !email) return;

    const val = target.value || '';
    const cursorPos = target.selectionStart;

    // Ensure cursor is positioned after typing
    if (cursorPos === null || cursorPos < trigger.length) return;

    // Check if substring before cursor matches exact trigger
    const textBeforeCursor = val.slice(0, cursorPos);
    if (textBeforeCursor.endsWith(trigger)) {
      const startPos = cursorPos - trigger.length;
      const textAfterCursor = val.slice(cursorPos);

      // Construct replaced value
      const newValue = val.slice(0, startPos) + email + textAfterCursor;
      const newCursorPos = startPos + email.length;

      // Update value safely using setRangeText if available
      if (typeof target.setRangeText === 'function') {
        target.setRangeText(email, startPos, cursorPos, 'end');
      } else {
        target.value = newValue;
        target.setSelectionRange(newCursorPos, newCursorPos);
      }

      // Dispatch synthetic input and change events for framework detection (React, Vue, Angular, Svelte)
      dispatchFrameworkEvents(target);
    }
  }

  /**
   * Handle text replacement in contentEditable elements
   */
  function handleContentEditable(target) {
    const trigger = config.trigger;
    const email = config.email;

    if (!trigger || !email) return;

    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const textNode = range.startContainer;

    // Ensure we are inside a Text node
    if (!range.collapsed || !target.contains(textNode)) return;
    if (textNode.nodeType !== Node.TEXT_NODE) return;

    const textContent = textNode.nodeValue || '';
    const cursorPos = range.startOffset;

    if (cursorPos < trigger.length) return;

    const textBeforeCursor = textContent.slice(0, cursorPos);
    if (textBeforeCursor.endsWith(trigger)) {
      const startPos = cursorPos - trigger.length;

      // Select and delete the trigger text range
      const replacementRange = document.createRange();
      replacementRange.setStart(textNode, startPos);
      replacementRange.setEnd(textNode, cursorPos);
      replacementRange.deleteContents();

      // Create and insert replacement email text node
      const emailNode = document.createTextNode(email);
      replacementRange.insertNode(emailNode);

      // Move selection cursor to the end of inserted email node
      const newRange = document.createRange();
      newRange.setStartAfter(emailNode);
      newRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(newRange);

      // Dispatch synthetic events for rich text editors
      dispatchFrameworkEvents(target);
    }
  }

  /**
   * Dispatch synthetic input & change events for modern JS web frameworks
   */
  function dispatchFrameworkEvents(element) {
    dispatchingFrameworkEvents = true;
    try {
      // Event for input listeners
      const inputEvent = new Event('input', { bubbles: true, cancelable: true });
      element.dispatchEvent(inputEvent);

      // Event for change listeners
      const changeEvent = new Event('change', { bubbles: true, cancelable: true });
      element.dispatchEvent(changeEvent);
    } catch (e) {
      // Silently catch any event dispatch errors on custom host pages
    } finally {
      dispatchingFrameworkEvents = false;
    }
  }

  /**
   * Global event handler for input event
   */
  function onInputEvent(e) {
    if (dispatchingFrameworkEvents || e.isComposing) return;
    if (!config.enabled || !config.trigger || !config.email) return;

    const target = e.target;
    if (isStandardInputElement(target)) {
      handleStandardInput(target);
    } else if (isContentEditableElement(target)) {
      handleContentEditable(target);
    }
  }

  // Register input event listener on global document capturing phase
  document.addEventListener('input', onInputEvent, true);

  // Initial load
  loadConfig();
})();
