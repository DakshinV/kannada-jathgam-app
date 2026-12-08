# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt

# --- React Native Standard Rules ---
-keep class com.facebook.react.common.Build { *; }
-keep class com.facebook.react.bridge.CatalystInstanceImpl { *; }
-keep class com.facebook.react.bridge.JavaScriptExecutor { *; }
-keep class com.facebook.react.bridge.ReactContext { *; }

# --- Razorpay Rules ---
-keep class com.razorpay.** {*;}
-dontwarn com.razorpay.**

# --- Google Mobile Ads (AdMob) Rules ---
-keep class com.google.android.gms.ads.** { *; }
-keep class com.google.ads.** { *; }

# --- React Native Vector Icons ---
-keep class com.oblador.vectoricons.** { *; }

# --- React Native Device Info ---
-keep class com.learnium.RNDeviceInfo.** { *; }

# --- Axios / OkHttp ---
-keepattributes Signature
-keepattributes *Annotation*
-keep class okhttp3.** { *; }
-keep interface okhttp3.** { *; }
-dontwarn okhttp3.**
