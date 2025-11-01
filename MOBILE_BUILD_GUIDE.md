# Plugg of Miami - Mobile App Build Guide

## Overview

Your web app has been successfully configured as a **native mobile application** using Capacitor. This guide will walk you through building and deploying to the iOS App Store and Google Play Store.

## 📱 What's Been Configured

✅ **Capacitor** installed and configured
✅ **iOS project** created in `/ios` directory
✅ **Android project** created in `/android` directory  
✅ **Native plugins** installed: SplashScreen, StatusBar, Keyboard
✅ **App identity** configured:
   - **App Name**: Plugg of Miami
   - **Bundle ID (iOS)**: com.pluggofmiami.app
   - **Package Name (Android)**: com.pluggofmiami.app
✅ **Brand colors** applied to splash screen and status bar

---

## 🚀 Prerequisites

### For iOS (App Store):
- **Mac computer** (required by Apple) or cloud Mac service like MacStadium
- **Xcode** 14+ installed from Mac App Store  
- **Apple Developer Account** ($99/year) - [Sign up here](https://developer.apple.com)
- **CocoaPods** installed: `sudo gem install cocoapods`

### For Android (Google Play):
- **Android Studio** installed - [Download here](https://developer.android.com/studio)
- **Google Play Developer Account** ($25 one-time) - [Sign up here](https://play.google.com/console)
- **Java JDK 11+** installed

---

## 📦 Building the App

### Step 1: Pull Your Code Locally

Since native builds require Xcode/Android Studio which aren't available in Replit, you'll need to work locally:

```bash
# Clone your Replit project
git clone <your-replit-git-url>
cd <project-directory>

# Install dependencies
npm install
```

### Step 2: Build the Web App

```bash
# Build the production web bundle
npm run build

# Sync with native platforms
npx cap sync
```

This creates optimized web assets in `dist/public` and copies them to iOS/Android projects.

---

## 🍎 iOS Build Process

### Initial Setup (First Time Only):

1. **Install iOS dependencies**:
   ```bash
   cd ios/App
   pod install
   cd ../..
   ```

2. **Open in Xcode**:
   ```bash
   npx cap open ios
   ```
   Or manually: Open `ios/App/App.xcworkspace` (NOT `.xcodeproj`)

### Configure in Xcode:

1. **Select your team**:
   - Click the project in left sidebar
   - Under "Signing & Capabilities" tab
   - Select your Apple Developer team

2. **Set app info**:
   - Display Name: "Plugg of Miami"
   - Bundle Identifier: `com.pluggofmiami.app`
   - Version: 1.0.0
   - Build: 1

3. **Add app icons**:
   - Click `Assets.xcassets` in left sidebar
   - Drag app icons (see Icon Requirements below)

4. **Configure capabilities** (if needed):
   - Camera (for photo uploads)
   - Location (for pickup locations)
   - Push Notifications (for booking updates)

### Build & Test:

1. **Test on simulator**:
   - Select simulator device (e.g., iPhone 15)
   - Click ▶️ Run button

2. **Test on physical device**:
   - Connect iPhone via USB
   - Select your device
   - Click ▶️ Run button
   - Trust developer certificate on device

### Submit to App Store:

1. **Create app in App Store Connect**:
   - Go to [App Store Connect](https://appstoreconnect.apple.com)
   - Click ➕ New App
   - Name: "Plugg of Miami"
   - Bundle ID: com.pluggofmiami.app
   - Fill in app information, screenshots, description

2. **Archive the app**:
   - In Xcode: Product → Archive
   - Wait for archive to complete
   - Click "Distribute App"
   - Select "App Store Connect"
   - Upload to Apple

3. **Submit for review**:
   - In App Store Connect, select your app
   - Click "Submit for Review"
   - Answer compliance questions
   - Submit

**Review time**: 1-3 days typically

---

## 🤖 Android Build Process

### Initial Setup:

1. **Open in Android Studio**:
   ```bash
   npx cap open android
   ```
   Or manually: Open the `android` folder in Android Studio

### Configure in Android Studio:

1. **Set app info** (`android/app/build.gradle`):
   ```gradle
   android {
       defaultConfig {
           applicationId "com.pluggofmiami.app"
           minSdkVersion 22
           targetSdkVersion 34
           versionCode 1
           versionName "1.0.0"
       }
   }
   ```

2. **Add app icons**:
   - Right-click `res` folder → New → Image Asset
   - Upload icon and generate all sizes

3. **Update app name** (`android/app/src/main/res/values/strings.xml`):
   ```xml
   <string name="app_name">Plugg of Miami</string>
   ```

### Build & Test:

1. **Test on emulator**:
   - Open AVD Manager
   - Create/start Android emulator
   - Click ▶️ Run button

2. **Test on physical device**:
   - Enable Developer Options on phone
   - Enable USB Debugging
   - Connect via USB
   - Click ▶️ Run button

### Generate Signed APK/Bundle:

1. **Create keystore** (first time only):
   ```bash
   keytool -genkey -v -keystore plugg-of-miami.keystore -alias pluggofmiami -keyalg RSA -keysize 2048 -validity 10000
   ```
   **⚠️ Save the keystore file and password securely!**

2. **Build release bundle**:
   - Build → Generate Signed Bundle / APK
   - Select "Android App Bundle"
   - Choose/create keystore
   - Select "release" build variant
   - Build

### Submit to Google Play:

1. **Create app in Play Console**:
   - Go to [Play Console](https://play.google.com/console)
   - Create Application
   - App name: "Plugg of Miami"
   - Default language: English
   - Category: Auto & Vehicles

2. **Complete store listing**:
   - Upload screenshots (phone & tablet)
   - High-res icon (512x512)
   - Feature graphic (1024x500)
   - Description, contact info

3. **Upload AAB**:
   - Production → Create new release
   - Upload the `.aab` file from step 2
   - Release notes
   - Submit for review

**Review time**: Few hours to 1-2 days typically

---

## 🎨 App Icon Requirements

### iOS:
- 1024x1024px (App Store)
- 180x180px (iPhone)
- 120x120px (iPhone)
- 167x167px (iPad Pro)
- 152x152px (iPad)

Use **[AppIcon.co](https://appicon.co)** to generate all sizes from one 1024x1024 image.

### Android:
- 512x512px (Play Store)
- Various sizes in `/res/mipmap-*` folders

Use Android Studio's Image Asset tool to generate from one source image.

### Design Guidelines:
- **No transparency** (fill with solid color background)
- **No text** on small icons
- Use your existing Plugg of Miami logo
- Test on both light and dark backgrounds

---

## 📸 Screenshot Requirements

### iOS:
- 6.7" iPhone (1290x2796) - iPhone 15 Pro Max
- 12.9" iPad Pro (2048x2732)
- 5-10 screenshots showing key features

### Android:
- Phone (1080x1920 min)
- Tablet (1200x1920 min)  
- 2-8 screenshots

**Pro tip**: Use emulators/simulators to capture authentic screenshots.

---

## 🔄 Updating Your App

When you make changes to your Replit app:

```bash
# 1. Pull latest code
git pull

# 2. Rebuild web app
npm run build

# 3. Sync with native platforms
npx cap sync

# 4. Open Xcode/Android Studio and build
npx cap open ios
# or
npx cap open android
```

Then increment version numbers and resubmit to stores.

---

## 🐛 Common Issues & Solutions

### iOS Build Fails:
**Problem**: "Could not find module"
**Solution**: 
```bash
cd ios/App
pod install --repo-update
cd ../..
```

### Android Build Fails:
**Problem**: "SDK location not found"
**Solution**: Create `android/local.properties`:
```
sdk.dir=/Users/YourName/Library/Android/sdk
```

### Web Assets Not Updating:
**Problem**: Changes don't appear in mobile app
**Solution**:
```bash
npm run build
npx cap copy
```

### Splash Screen Not Showing:
**Problem**: White screen on launch
**Solution**: Ensure `@capacitor/splash-screen` is installed and configured in `capacitor.config.ts`

---

## 💰 Costs Summary

| Item | Cost | Frequency |
|------|------|-----------|
| Apple Developer Program | $99 | Annual |
| Google Play Developer | $25 | One-time |
| Mac (for iOS builds) | Varies | One-time or cloud rental |

---

## 📚 Resources

- [Capacitor Documentation](https://capacitorjs.com)
- [iOS App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policy](https://play.google.com/about/developer-content-policy/)
- [App Icon Generator](https://appicon.co)
- [Screenshot Sizes Reference](https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications)

---

## ✅ Checklist Before Submission

### Both Platforms:
- [ ] App icons added (all sizes)
- [ ] Splash screen configured
- [ ] App tested on real device
- [ ] All features working
- [ ] No console errors
- [ ] Privacy policy URL added (if collecting data)
- [ ] Contact email set

### iOS Specific:
- [ ] Signed with Apple Developer certificate
- [ ] App Store screenshots captured
- [ ] Description written
- [ ] Keywords selected
- [ ] Pricing tier selected
- [ ] Age rating completed

### Android Specific:
- [ ] Signed with release keystore
- [ ] Play Store screenshots captured
- [ ] Description written
- [ ] Content rating completed
- [ ] Target audience selected
- [ ] Pricing set

---

## 🎉 Launch Strategy

1. **Soft launch**: Release to limited region first
2. **Beta testing**: Use TestFlight (iOS) and Internal Testing (Android)
3. **Gather feedback**: Fix bugs before full launch
4. **Marketing**: Announce on Instagram (@pluggofmia)
5. **Monitor**: Check reviews and crash reports daily
6. **Update**: Regular updates keep users engaged

---

## 🆘 Need Help?

- **Capacitor Issues**: [Capacitor Forum](https://forum.ionicframework.com/c/capacitor)
- **iOS Issues**: [Apple Developer Forums](https://developer.apple.com/forums/)
- **Android Issues**: [Stack Overflow](https://stackoverflow.com/questions/tagged/android)

---

**Your app is now ready to be built as a native mobile app! Good luck with your App Store and Play Store submissions! 🚀**
