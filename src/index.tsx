import Thumbmark from './NativeThumbmark';

export function multiply(a: number, b: number): number {
  // Works for both old and new architectures
  // The native implementation handles synchronous execution
  return Thumbmark.multiply(a, b);
}
