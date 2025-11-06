import Thumbmark from './NativeThumbmark';

/**
 * Get unique device fingerprint ID (SHA-256 hash)
 * @returns Promise resolving to device fingerprint ID string
 * @example
 * const deviceId = await getDeviceId();
 * console.log(deviceId); // "a1b2c3d4e5f6..."
 */
export function getDeviceId(): Promise<string> {
  return Thumbmark.getDeviceId();
}

/**
 * Get detailed device fingerprint information
 * @returns Promise resolving to fingerprint object containing device details
 * @example
 * const fingerprint = await getFingerprint();
 * console.log(fingerprint); // { device: {...}, processor: {...}, ... }
 */
export async function getFingerprint(): Promise<any> {
  const fingerprintJson = await Thumbmark.getFingerprint();
  return JSON.parse(fingerprintJson);
}

/**
 * Get persistent device ID (UUID) stored in secure storage
 * This ID persists across app reinstalls via:
 * - iOS: iCloud Keychain (survives app reinstall and factory reset if iCloud is enabled)
 * - Android: SharedPreferences with backup (survives app reinstall if backup is enabled)
 *
 * @param expiryDays Optional number of days until the ID expires and a new one is generated.
 *                   If not provided or 0, the ID never expires.
 * @returns Promise resolving to persistent UUID string
 * @example
 * // Get persistent ID that never expires
 * const persistentId = await getPersistentId();
 * console.log(persistentId); // "550e8400-e29b-41d4-a716-446655440000"
 *
 * @example
 * // Get persistent ID that expires in 30 days
 * const persistentId = await getPersistentId(30);
 * console.log(persistentId); // "550e8400-e29b-41d4-a716-446655440000"
 */
export function getPersistentId(expiryDays?: number): Promise<string> {
  return Thumbmark.getPersistentId(expiryDays || 0);
}
