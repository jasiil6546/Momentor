// utils/safeJson.js
// Utility to safely parse a Fetch Response as JSON.
// Returns parsed JSON if possible, otherwise returns null.
// This helps avoid uncaught TypeError when response.json() fails.

/**
 * Safely parse a Fetch API Response into JSON.
 * @param {Response} response - The fetch response object.
 * @returns {Promise<any|null>} Parsed JSON object or null on failure.
 */
export async function safeJson(response) {
  if (!response) return null;
  try {
    // Attempt to parse as JSON directly.
    return await response.json();
  } catch (e) {
    // Fallback: try to read as text and then JSON.parse.
    try {
      const text = await response.text();
      return JSON.parse(text);
    } catch (inner) {
      console.warn('safeJson: failed to parse response as JSON', e);
      return null;
    }
  }
}
