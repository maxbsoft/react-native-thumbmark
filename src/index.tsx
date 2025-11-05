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
