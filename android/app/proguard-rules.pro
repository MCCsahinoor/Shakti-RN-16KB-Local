# Keep React Native classes and interfaces
-keep class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**

# Keep Hermes engine classes (since you’re using Bridgeless mode)
-keep class com.facebook.hermes.** { *; }
-dontwarn com.facebook.hermes.**

# Keep JS engine interface
-keep class com.facebook.jni.** { *; }
-dontwarn com.facebook.jni.**

# Keep React Native module interfaces and annotations
-keep @interface com.facebook.react.bridge.ReactModule
-keep @interface com.facebook.react.bridge.ReactMethod

# Keep your application and ReactNativeHost implementation
-keep class * extends com.facebook.react.ReactNativeHost { *; }
-keep class * extends com.facebook.react.ReactApplication { *; }

# Keep native modules and packages
-keep class * extends com.facebook.react.bridge.JavaScriptModule { *; }
-keep class * extends com.facebook.react.bridge.NativeModule { *; }
-keep class * extends com.facebook.react.ReactPackage { *; }

# Keep TurboModules (important in bridgeless mode)
-keep class com.facebook.react.turbomodule.** { *; }

# Keep any auto-linked or custom native modules
-keep class com.berger.app.suvidha.dealer.** { *; }

# (Optional) if using Gson or Moshi
-dontwarn com.ryanharter.auto.value.gson.**
-keep class com.ryanharter.auto.value.gson.** { *; }

# Avoid warnings about annotations or JNI
-dontwarn javax.annotation.**
-dontwarn com.facebook.soloader.**
