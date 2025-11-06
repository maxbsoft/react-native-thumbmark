#import "Thumbmark.h"

#if __has_include(<Thumbmark/Thumbmark-Swift.h>)
#import <Thumbmark/Thumbmark-Swift.h>
#else
#import "Thumbmark-Swift.h"
#endif

@implementation Thumbmark

RCT_EXPORT_MODULE()

// MARK: - Thumbmark Methods

RCT_EXPORT_METHOD(getDeviceId:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
    [ThumbmarkBridge getDeviceId:^(NSString * _Nullable deviceId, NSError * _Nullable error) {
        if (error != nil) {
            reject(@"THUMBMARK_ERROR", @"Failed to get device ID", error);
        } else {
            resolve(deviceId);
        }
    }];
}

RCT_EXPORT_METHOD(getFingerprint:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
    [ThumbmarkBridge getFingerprint:^(NSString * _Nullable fingerprint, NSError * _Nullable error) {
        if (error != nil) {
            reject(@"THUMBMARK_ERROR", @"Failed to get fingerprint", error);
        } else {
            resolve(fingerprint);
        }
    }];
}

RCT_EXPORT_METHOD(getPersistentId:(double)expiryDays
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
    NSNumber *days = (expiryDays > 0) ? @((int)expiryDays) : nil;
    [ThumbmarkBridge getPersistentId:days completion:^(NSString * _Nullable persistentId, NSError * _Nullable error) {
        if (error != nil) {
            reject(@"THUMBMARK_ERROR", @"Failed to get persistent ID", error);
        } else {
            resolve(persistentId);
        }
    }];
}

#ifdef RCT_NEW_ARCH_ENABLED
// New Architecture (TurboModule) support
- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeThumbmarkSpecJSI>(params);
}
#endif

@end
