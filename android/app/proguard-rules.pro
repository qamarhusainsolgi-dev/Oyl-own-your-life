# OYL — Own Your Life ProGuard / R8 release keep rules

# Keep line numbers for crash debugging without revealing local filenames
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Keep OYL Kotlin host classes
-keep class com.oyl.ownyourlife.** { *; }

# Keep Capacitor core bridge & plugin reflection entry points
-keep class com.getcapacitor.** { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * extends com.getcapacitor.Plugin {
    @com.getcapacitor.PluginMethod public *;
    @com.getcapacitor.annotation.PermissionCallback *;
    @com.getcapacitor.annotation.ActivityCallback *;
}

# Keep WebView JavaScript interfaces intact
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep AndroidX SplashScreen
-keep class androidx.core.splashscreen.** { *; }
