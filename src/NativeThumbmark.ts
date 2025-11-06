import type { TurboModule } from 'react-native';
import { TurboModuleRegistry, NativeModules } from 'react-native';

export interface Spec extends TurboModule {
  /**
   * Get device fingerprint ID (SHA-256 hash)
   * @returns Promise resolving to fingerprint ID string
   */
  getDeviceId(): Promise<string>;

  /**
   * Get detailed device fingerprint as JSON string
   * @returns Promise resolving to fingerprint JSON string
   */
  getFingerprint(): Promise<string>;

  /**
   * Get persistent device ID (UUID) stored in secure storage
   * This ID persists across app reinstalls (iOS: via iCloud keychain, Android: via backup)
   * @param expiryDays Optional number of days until the ID expires and a new one is generated
   * @returns Promise resolving to persistent UUID string
   */
  getPersistentId(expiryDays?: number): Promise<string>;
}

// Try to get the TurboModule first (new architecture)
// If not available, fall back to NativeModules (old architecture)
// @ts-ignore
const isTurboModuleEnabled = global.__turboModuleProxy != null;

const ThumbmarkModule = isTurboModuleEnabled
  ? TurboModuleRegistry.getEnforcing<Spec>('Thumbmark')
  : NativeModules.Thumbmark;

export default ThumbmarkModule as Spec;
