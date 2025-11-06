package com.thumbmark

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import com.facebook.react.module.annotations.ReactModule
import com.thumbmarkjs.thumbmark_android.Thumbmark
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.serialization.json.Json
import kotlinx.serialization.encodeToString

@ReactModule(name = ThumbmarkModule.NAME)
class ThumbmarkModule(private val reactContext: ReactApplicationContext) :
  NativeThumbmarkSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  @ReactMethod
  override fun getDeviceId(promise: Promise) {
    CoroutineScope(Dispatchers.IO).launch {
      try {
        val deviceId = Thumbmark.id(reactContext)
        promise.resolve(deviceId)
      } catch (e: Exception) {
        promise.reject("THUMBMARK_ERROR", "Failed to get device ID", e)
      }
    }
  }

  @ReactMethod
  override fun getFingerprint(promise: Promise) {
    CoroutineScope(Dispatchers.IO).launch {
      try {
        val fingerprint = Thumbmark.fingerprint(reactContext)
        val json = Json.encodeToString(fingerprint)
        promise.resolve(json)
      } catch (e: Exception) {
        promise.reject("THUMBMARK_ERROR", "Failed to get fingerprint", e)
      }
    }
  }

  @ReactMethod
  override fun getPersistentId(expiryDays: Double?, promise: Promise) {
    try {
      val days = if (expiryDays != null && expiryDays > 0) expiryDays.toInt() else null
      val persistentId = PersistentIdHelper.getPersistentId(reactContext, days)
      promise.resolve(persistentId)
    } catch (e: Exception) {
      promise.reject("THUMBMARK_ERROR", "Failed to get persistent ID", e)
    }
  }

  companion object {
    const val NAME = "Thumbmark"
  }
}
