import ExpoModulesCore

public class ExpoDeviceUniqueIdModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoDeviceUniqueId")

    Function("getDuid") { () -> String in
      return getDuid()
    }
  }

  private func getDuid() -> String {
    // Try preferred method first
    if let vendorId = UIDevice.current.identifierForVendor?.uuidString {
      return vendorId
    }

    // Fallback for generated UUID
    let userDefaults = UserDefaults.standard
    let key = "ExpoDeviceUniqueId"

    if let storedId = userDefaults.string(forKey: key) {
      return storedId
    }

    let duid = UUID().uuidString

    userDefaults.set(duid, forKey: key)
    userDefaults.synchronize()

    return duid
  }
}
