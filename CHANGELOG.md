# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-07

### Added

- Initial release of react-native-thumbmark
- **Device ID**: SHA-256 hash-based unique device identifier
  - `getDeviceId()` method for generating device fingerprint hash
  - Computed from device hardware and system parameters
- **Persistent ID**: UUID stored in secure storage
  - `getPersistentId(expiryDays?)` method for persistent device identification
  - iOS: Stored in iCloud Keychain (survives app reinstall and factory reset)
  - Android: Stored in SharedPreferences with backup support
  - Optional expiry mechanism (auto-regenerate after N days)
- **Detailed Fingerprint**: Comprehensive device information
  - `getFingerprint()` method returning detailed device data
  - Includes: processor, memory, capture devices, accessibility, locality, communication
  - JSON-formatted output for easy parsing
- **Cross-platform Support**: iOS and Android implementations
  - iOS: Swift implementation using thumbmark-swift library
  - Android: Kotlin implementation using thumbmark-android library
- **Architecture Support**: Both Old and New React Native architectures
  - Old Architecture: React Native Bridge
  - New Architecture: TurboModules with automatic detection
- **Security Features**:
  - iOS: iCloud Keychain integration via SimpleKeychain
  - Android: SharedPreferences with backup enabled
- **TypeScript Support**: Full TypeScript definitions included
- **Documentation**:
  - Comprehensive README with usage examples
  - API reference documentation
  - Privacy and permissions guidelines

### Dependencies

- iOS: SimpleKeychain (~> 1.1) for secure storage
- Android: kotlinx-serialization-json (1.6.0) for JSON handling
- Android: kotlinx-coroutines-android (1.7.3) for async operations

### Credits

This library integrates code from:
- [thumbmark-swift](https://github.com/thumbmarkjs/thumbmark-swift) (MIT License)
- [thumbmark-android](https://github.com/thumbmarkjs/thumbmark-android) (MIT License)
- [SimpleKeychain](https://github.com/auth0/SimpleKeychain) by Auth0 (MIT License)

[1.0.0]: https://github.com/maxbsoft/react-native-thumbmark/releases/tag/v1.0.0
