#import "Thumbmark.h"

@implementation Thumbmark

RCT_EXPORT_MODULE()

#ifdef RCT_NEW_ARCH_ENABLED
// New Architecture (TurboModule) support - synchronous by default
- (NSNumber *)multiply:(double)a b:(double)b {
    NSNumber *result = @(a * b);
    return result;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeThumbmarkSpecJSI>(params);
}
#else
// Old Architecture (Bridge) support - use blocking synchronous method
RCT_EXPORT_BLOCKING_SYNCHRONOUS_METHOD(multiply:(double)a b:(double)b)
{
    return @(a * b);
}
#endif

@end
