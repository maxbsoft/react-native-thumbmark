import Foundation
import CryptoKit

@objc(ThumbmarkBridge)
public class ThumbmarkBridge: NSObject {

    @objc
    public static func getDeviceId(_ completion: @escaping (String?, Error?) -> Void) {
        Task { @MainActor in
            do {
                let thumbmark = Thumbmark.instance
                let id = await thumbmark.id
                completion(id, nil)
            } catch {
                completion(nil, error)
            }
        }
    }

    @objc
    public static func getFingerprint(_ completion: @escaping (String?, Error?) -> Void) {
        Task { @MainActor in
            do {
                let thumbmark = Thumbmark.instance
                let fingerprint = await thumbmark.fingerprint
                let encoder = JSONEncoder()
                encoder.outputFormatting = [.sortedKeys, .prettyPrinted]
                let data = try encoder.encode(fingerprint)
                let jsonString = String(data: data, encoding: .utf8)
                completion(jsonString, nil)
            } catch {
                completion(nil, error)
            }
        }
    }

    @objc
    public static func getPersistentId(_ expiryDays: NSNumber?, completion: @escaping (String?, Error?) -> Void) {
        Task { @MainActor in
            do {
                let thumbmark = Thumbmark.instance
                let days = expiryDays?.intValue
                let uuid = thumbmark.persistentId(withExpiry: days)
                completion(uuid.uuidString, nil)
            } catch {
                completion(nil, error)
            }
        }
    }
}
