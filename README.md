# Quest Fit

Quest Fit is a React Native + MobX app where players complete daily fitness quests and gain/lose fantasy rewards.

## Health integrations implemented

- iOS: `react-native-health` (Apple HealthKit)
- Android: `react-native-google-fit` (Google Fit)
- Fallback: manual activity values in the model when native data is unavailable

## What was added

- Native health source adapter in `src/healthSource.js`
- Daily activity sync and fallback state in `src/fitnessModel.js`
- Quest screen sync on mount in `src/reactjs/questPresenter.jsx`
- Native permissions in `app.json`

## Run/setup notes

Because this uses native modules, you must run with a native dev build (not Expo Go).

1. Install dependencies:

	`npm install`

2. Generate native projects:

	`npx expo prebuild`

3. Run on device/emulator:

	`npx expo run:ios`

	`npx expo run:android`

On iOS, you also need HealthKit capability enabled in Xcode for the generated iOS project.