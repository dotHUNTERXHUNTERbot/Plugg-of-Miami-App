# Quick Start: Building Native Mobile App

## TL;DR

Your Plugg of Miami web app is now configured as a native mobile app! 🎉

## What You Can Do Now

### Build Web App & Sync
```bash
npm run build
npx cap sync
```

### Open in Native IDEs
```bash
# iOS (requires Mac)
npx cap open ios

# Android  
npx cap open android
```

## What's Included

✅ iOS project in `/ios` folder
✅ Android project in `/android` folder  
✅ Native splash screen with purple/gold colors
✅ Status bar styling
✅ Keyboard management

## Next Steps

1. **Read the full guide**: See `MOBILE_BUILD_GUIDE.md` for complete instructions
2. **Get accounts**:
   - [Apple Developer](https://developer.apple.com) - $99/year
   - [Google Play Developer](https://play.google.com/console) - $25 one-time
3. **Get a Mac** (for iOS) or use cloud Mac service
4. **Install tools**:
   - iOS: Xcode from Mac App Store
   - Android: Android Studio
5. **Build & submit!**

## Key Commands

| Command | What It Does |
|---------|-------------|
| `npm run build` | Build production web app |
| `npx cap sync` | Copy web files to iOS/Android |
| `npx cap open ios` | Open iOS project in Xcode |
| `npx cap open android` | Open Android project in Android Studio |
| `npx cap copy` | Copy web files without building native |

## App Identity

- **App Name**: Plugg of Miami
- **iOS Bundle ID**: com.pluggofmiami.app  
- **Android Package**: com.pluggofmiami.app

## Important Files

- `capacitor.config.ts` - Main configuration
- `/ios` - iOS Xcode project
- `/android` - Android Studio project
- `MOBILE_BUILD_GUIDE.md` - Full documentation

---

**Questions?** See the full guide or check [Capacitor docs](https://capacitorjs.com).
