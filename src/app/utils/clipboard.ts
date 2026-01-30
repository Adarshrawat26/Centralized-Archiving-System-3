/**
 * Copy text to clipboard with fallback for when Clipboard API is blocked
 * @param text The text to copy
 * @param id The ID to set as copied (for UI feedback)
 * @param setCopiedCallback Callback to update copied state
 * @returns Promise that resolves when copy is successful
 */
export async function copyToClipboard(
  text: string,
  id: string,
  setCopiedCallback: (id: string | null) => void
): Promise<void> {
  // Try modern Clipboard API first
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCallback(id);
      setTimeout(() => setCopiedCallback(null), 2000);
      return;
    } catch (err) {
      // Fall through to fallback method
      console.warn('Clipboard API failed, using fallback:', err);
    }
  }

  // Fallback method using textarea
  const success = fallbackCopyToClipboard(text);
  if (success) {
    setCopiedCallback(id);
    setTimeout(() => setCopiedCallback(null), 2000);
  }
}

/**
 * Fallback copy method using document.execCommand (works in more contexts)
 */
function fallbackCopyToClipboard(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  
  // Make the textarea invisible but accessible
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.width = '2em';
  textarea.style.height = '2em';
  textarea.style.padding = '0';
  textarea.style.border = 'none';
  textarea.style.outline = 'none';
  textarea.style.boxShadow = 'none';
  textarea.style.background = 'transparent';
  textarea.style.opacity = '0';
  
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  
  try {
    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    return successful;
  } catch (err) {
    console.error('Fallback copy failed:', err);
    document.body.removeChild(textarea);
    return false;
  }
}