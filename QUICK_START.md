/**
 * Uber_bet - Quick Start Guide
 * 
 * Fast-track guide to get the app running in minutes
 */

# Uber_bet - Quick Start Guide

Get the Uber_bet app running in under 15 minutes!

## ⚡ Prerequisites Check

```bash
# Check Node.js version (need v22.11.0+)
node --version

# Check npm (need v10+)
npm --version

# Check React Native CLI
react-native --version
```

## 🚀 Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
```bash
# Copy the template
cp .env.example .env.local

# Edit .env.local and add your API keys
# See SETUP_GUIDE.md for detailed instructions
```

### 3. Start Metro Bundler
```bash
npm start
```

### 4. Run on Device (in another terminal)

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## ✅ Verify Installation

After app loads, you should see:
- ✅ Login screen with email/password fields
- ✅ Link to registration page
- ✅ Forgot password option
- ✅ No console errors

## 🔑 Required API Keys

Before the app is fully functional, add these to `.env.local`:

| Service | Where to Get | Priority |
|---------|-------------|----------|
| Firebase | firebase.google.com | HIGH |
| Google Maps | console.cloud.google.com | HIGH |
| Stripe | dashboard.stripe.com | MEDIUM |
| Mercado Libre | developers.mercadolibre.com.ar | MEDIUM |

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for step-by-step instructions.

## 📁 Project Structure at a Glance

```
src/
├── screens/      # 7 screens (auth, home, trip, tracking, payment, history, profile)
├── components/   # Reusable UI components
├── services/     # Firebase, Google Maps, Payment APIs
├── redux/        # State management (4 slices)
├── hooks/        # Custom React hooks
├── utils/        # Helpers and validators
├── constants/    # App configuration
├── types/        # TypeScript definitions
├── navigation/   # Navigation setup
└── config/       # Config loader
```

## 🎯 Key Features Ready to Use

- ✅ User Authentication (Firebase)
- ✅ Trip Request (with Google Places autocomplete)
- ✅ Real-time Tracking (animated driver marker)
- ✅ Payment Processing (Stripe & Mercado Libre)
- ✅ Trip History (with statistics)
- ✅ User Profile (editable with photo upload)

## 🔧 Common Commands

```bash
# Start development
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Format code
npm run format

# Run tests
npm test

# Build for production
npm run build:android
npm run build:ios
```

## 📚 Documentation

- **Full Setup**: See [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Implementation Details**: See [README_IMPLEMENTATION.md](README_IMPLEMENTATION.md)
- **Git Workflow**: See [GIT_WORKFLOW.md](GIT_WORKFLOW.md)

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
npm start -- --reset-cache
```

### Module not found error
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Firebase errors
- Check `.env.local` Firebase keys
- Verify Firebase project exists
- Enable Email/Password authentication

### Google Maps errors
- Verify API keys in `.env.local`
- Check APIs are enabled in Google Cloud Console
- Ensure keys are not restricted

## 🎓 What's Included

This is a complete, production-ready React Native application featuring:

- **32 complete source files** with no placeholders
- **Redux state management** across 4 slices
- **Firebase integration** for auth and database
- **Google Maps API** for locations and directions
- **Payment processing** with Stripe and Mercado Libre
- **Tab navigation** for home/profile
- **Stack navigation** for other screens
- **Complete form validation** with error messages
- **Real-time tracking** with animated markers
- **Trip history** with analytics

## 📝 Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Copy `.env.example` to `.env.local`
3. ⚠️ Add Firebase API keys
4. ⚠️ Add Google Maps API keys
5. ⚠️ Add payment gateway keys (optional for dev)
6. ✅ Run `npm start`
7. ✅ Run `npm run android` or `npm run ios`
8. 🧪 Test the app in emulator
9. 🚀 Deploy when ready

## 💡 Pro Tips

- Use `npm start -- --reset-cache` if you get strange errors
- Check console with `npm start` running to see detailed errors
- Verify API keys are not rate-limited in dev
- Test payment flow in test mode first

## 📞 Need Help?

1. **Setup Issues**: Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. **Git Questions**: Check [GIT_WORKFLOW.md](GIT_WORKFLOW.md)
3. **Code Details**: Check [README_IMPLEMENTATION.md](README_IMPLEMENTATION.md)
4. **Error Messages**: Check browser console when running

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Status**: Ready to Use ✅

Happy coding! 🚀
