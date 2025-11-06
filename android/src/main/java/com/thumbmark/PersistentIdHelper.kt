package com.thumbmark

import android.content.Context
import android.content.SharedPreferences
import java.util.UUID
import java.util.Calendar

/**
 * Helper class for managing persistent device IDs in Android
 * Similar to iOS Keychain approach, but using SharedPreferences with backup enabled
 */
object PersistentIdHelper {
    private const val PREFS_NAME = "thumbmark_persistent_storage"
    private const val KEY_PERSISTENT_ID = "persistent_device_id"
    private const val KEY_EXPIRY_DATE = "persistent_id_expiry_date"

    /**
     * Get or create a persistent UUID that survives app reinstalls (when backup is enabled)
     * @param context Android context
     * @param expiryDays Optional number of days until the ID expires. If null, ID never expires
     * @return UUID string
     */
    fun getPersistentId(context: Context, expiryDays: Int? = null): String {
        val prefs = getSharedPreferences(context)

        // Check if we have a stored ID
        val storedId = prefs.getString(KEY_PERSISTENT_ID, null)
        val expiryDate = prefs.getLong(KEY_EXPIRY_DATE, 0L)

        // Check if ID exists and is still valid (not expired)
        if (storedId != null) {
            if (expiryDays == null) {
                // No expiry set, return existing ID
                return storedId
            }

            // Check if ID has expired
            val currentTime = System.currentTimeMillis()
            if (expiryDate > 0 && currentTime < expiryDate) {
                // ID still valid
                return storedId
            }
        }

        // Generate new ID
        val newId = UUID.randomUUID().toString()

        // Calculate expiry date if specified
        val newExpiryDate = if (expiryDays != null) {
            val calendar = Calendar.getInstance()
            calendar.add(Calendar.DAY_OF_YEAR, expiryDays)
            calendar.timeInMillis
        } else {
            0L // 0 means no expiry
        }

        // Store the new ID and expiry date
        prefs.edit().apply {
            putString(KEY_PERSISTENT_ID, newId)
            putLong(KEY_EXPIRY_DATE, newExpiryDate)
            apply()
        }

        return newId
    }

    /**
     * Get SharedPreferences with backup enabled
     * This allows the persistent ID to survive app reinstalls when Android backup is enabled
     */
    private fun getSharedPreferences(context: Context): SharedPreferences {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    }

    /**
     * Clear the stored persistent ID (useful for testing)
     */
    fun clearPersistentId(context: Context) {
        val prefs = getSharedPreferences(context)
        prefs.edit().apply {
            remove(KEY_PERSISTENT_ID)
            remove(KEY_EXPIRY_DATE)
            apply()
        }
    }
}
