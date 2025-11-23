package expo.modules.deviceuniqueid

import android.content.Context
import android.provider.Settings
import android.content.SharedPreferences

import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

import java.util.UUID
import androidx.core.content.edit

class ExpoDeviceUniqueIdModule : Module() {
  private val context get() = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("ExpoDeviceUniqueId")

    Function("getDuid") {
      getDuid()
    }
  }

  private fun getDuid(): String {
    // Try preferred method first
    try {
      val androidId = Settings.Secure.getString(context.contentResolver, Settings.Secure.ANDROID_ID)

      // We ignore empty or the default emulator ID
      if (!androidId.isNullOrEmpty() && androidId != "9774d56d682e549c") {
        return androidId
      }
    } catch (e: Exception) {}

    // Fallback for generated UUID
    val sharedPreferences: SharedPreferences = context.getSharedPreferences("ExpoDeviceUniqueId", Context.MODE_PRIVATE)
    val key = "expo_device_unique_id"
    val storedId = sharedPreferences.getString(key, null)

    if (!storedId.isNullOrEmpty()) {
      return storedId
    }

    val duid = UUID.randomUUID().toString()

    sharedPreferences.edit { putString(key, duid) }

    return duid
  }
}
