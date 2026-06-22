/**
 * Secure client-side password breach check using HaveIBeenPwned API (K-Anonymity protocol).
 * This sends only the first 5 characters of the SHA-1 hash to the API.
 */

async function sha1(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-1', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

export interface BreachCheckResult {
  isBreached: boolean;
  count: number;
}

export async function checkPasswordBreach(password: string): Promise<BreachCheckResult> {
  if (!password || password.length === 0) {
    return { isBreached: false, count: 0 };
  }

  try {
    const fullHash = await sha1(password);
    const prefix = fullHash.substring(0, 5);
    const suffix = fullHash.substring(5);

    // Call HaveIBeenPwned Range API
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    
    if (!response.ok) {
      throw new Error(`HIBP API error: ${response.statusText}`);
    }

    const text = await response.text();
    const lines = text.split('\n');

    for (const line of lines) {
      const [returnedSuffix, countStr] = line.trim().split(':');
      if (returnedSuffix === suffix) {
        const count = parseInt(countStr, 10);
        return { isBreached: true, count };
      }
    }

    return { isBreached: false, count: 0 };
  } catch (error) {
    console.error('Error during password breach check:', error);
    // Fallback: don't break the application if API is blocked or offline
    return { isBreached: false, count: 0 };
  }
}
