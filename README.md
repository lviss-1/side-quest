# Side Quest Log

An iOS app that turns everyday activities into quests. Roll a random quest, accept it with a triple-tap, prove you did it with a photo and a location stamp, and earn XP to climb from Novice to Legend.

Built with bare React Native (no Expo) for a mobile development class.

## How it works

1. **Board:** roll a quest from the Bored API. Your rank, total XP and progress to the next rank sit at the top.
2. **Detail:** tap the dashed zone 3 times within 0.6 seconds of each tap to accept the quest.
3. **Proof:** take a photo (or pick one on the simulator) and the app stamps your current location.
4. **Journal:** every completed quest with its photo, date and coordinates, plus your rank card.

Only one quest can be active at a time. Your journal is saved on the device and survives closing the app.

## Class requirements

| Requirement | Where it lives |
|---|---|
| 4+ screens | `screens/BoardScreen.jsx`, `DetailScreen.jsx`, `ProofScreen.jsx`, `JournalScreen.jsx` |
| Data passed between screens | `App.js` owns all state and passes the quest, quest list, handlers and `changeScreen` down as props |
| Device data capture | Camera photo (`react-native-image-picker`) and GPS (`@react-native-community/geolocation`) on the Proof screen |
| Local storage across restarts | `storage.js`, the only file that uses AsyncStorage |
| Free API | [Bored API](https://bored-api.appbrewery.com/random), with a built-in backup list if it's down |
| Enum | `enums.js`: `Screen`, `QuestStatus`, `Difficulty`, `Rank` |
| Multi-tap feature | Triple-tap to accept on the Detail screen |
| App icon | `ios/SideQuestLog/Images.xcassets/AppIcon.appiconset` |

## Project structure

```
App.js          state, handlers, and the screen switch
TabBar.jsx      Board / Journal tab bar
enums.js        the four enums
quests.js       pure functions: API fetch, quest building, XP and rank math
storage.js      load and save quests with AsyncStorage
theme.js        colors and shared styles
screens/        the four screens
```

Screens are switched with a `currentScreen` state and a `switch` in `App.js` instead of a navigation library. XP and rank are never stored; they're calculated from the completed quests every render, so they can't fall out of sync.

## Running it

Requirements: macOS, Xcode, Node 22.11+, CocoaPods.

```sh
npm install
cd ios && pod install && cd ..
npx react-native run-ios
```

On the simulator:

- There's no camera, so "Take photo" opens the photo library instead.
- Set a location under **Simulator > Features > Location > Custom Location** so the location stamp has something to report.
