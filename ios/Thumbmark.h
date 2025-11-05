#ifdef RCT_NEW_ARCH_ENABLED
#import <ThumbmarkSpec/ThumbmarkSpec.h>
#endif

#import <React/RCTBridgeModule.h>

#ifdef RCT_NEW_ARCH_ENABLED
@interface Thumbmark : NSObject <NativeThumbmarkSpec>
#else
@interface Thumbmark : NSObject <RCTBridgeModule>
#endif

@end
