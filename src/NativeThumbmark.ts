import type { TurboModule } from 'react-native';
import { TurboModuleRegistry, NativeModules } from 'react-native';

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
}

// Try to get the TurboModule first (new architecture)
// If not available, fall back to NativeModules (old architecture)
// @ts-ignore
const isTurboModuleEnabled = global.__turboModuleProxy != null;

const ThumbmarkModule = isTurboModuleEnabled
  ? TurboModuleRegistry.getEnforcing<Spec>('Thumbmark')
  : NativeModules.Thumbmark;

export default ThumbmarkModule as Spec;
