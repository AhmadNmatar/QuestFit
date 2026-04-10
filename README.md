# QuestFit

## Short Description

QuestFit is a fitness app with a small fantasy game theme. The idea is to make daily exercise feel more fun by turning it into quests instead of just showing raw activity data. Users can complete daily tasks, gain progress on their character, and keep track of their history.

## What We Have Done

So far, we have built the main structure of the app and connected the most important parts together.

- created a tab-based app with Home, Quest, History, Inventory, and Profile pages
- added daily quests that can be completed and tracked
- connected the home page and quest page to the same reactive model
- added character XP and level progress
- added Firebase authentication for sign in and sign up
- added Firestore persistence so user progress can be saved
- added history and calendar views for completed and failed quests
- added an inventory/reward view
- added manual activity input as a fallback when health data is not available

## What We Still Plan To Do

- improve the reward and inventory system
- polish the UI and make the app feel more complete visually
- improve some feedback messages and error handling
- continue testing on different devices
- expand health and fitness integrations where possible

## Project File Structure

### Main Files

- `README.md`: short project description and project overview
- `package.json`: project dependencies and scripts
- `app.json`: Expo app configuration
- `babel.config.js`: Babel configuration

### App Routing

- `src/app/_layout.jsx`: main tab layout and app navigation
- `src/app/index.jsx`: Home page route
- `src/app/quest.jsx`: Quest page route
- `src/app/history.jsx`: History page route
- `src/app/inventory.jsx`: Inventory page route
- `src/app/profile.jsx`: Profile page route

### Presenters

- `src/reactjs/homePresenter.jsx`: logic for the Home page
- `src/reactjs/questPresenter.jsx`: logic for the Quest page
- `src/reactjs/historyPresenter.jsx`: logic for the History page
- `src/reactjs/inventoryPresenter.jsx`: logic for the Inventory page
- `src/reactjs/profilePresenter.jsx`: logic for the Profile page

### Views

- `src/views/characterView.jsx`: shows character name, level, and XP bar
- `src/views/dailyQuestView.jsx`: shows quest list, activity, and manual input
- `src/views/historyView.jsx`: combines the history calendar and details sections
- `src/views/historyCalendarView.jsx`: calendar view for quest history
- `src/views/historyDetailsView.jsx`: list of history entries
- `src/views/inventoryView.jsx`: shows collected items
- `src/views/inventoryDetailsView.jsx`: shows details for a selected item
- `src/views/profileView.jsx`: profile page UI
- `src/views/signInUpView.jsx`: login and sign-up UI
- `src/views/searchFormView.jsx`: search form for exercises
- `src/views/searchResultsView.jsx`: search results for exercises
- `src/views/suspenseView.jsx`: loading/error state view
- `src/views/cardStyle.js`: shared card styling

### Model And Data

- `src/fitnessModel.js`: main app state and quest logic
- `src/mobxReactiveModel.js`: reactive MobX version of the model
- `src/firestoreModel.js`: saving and loading model data from Firestore
- `src/data/items.js`: item and reward data

### Firebase And Auth

- `src/firebaseConfig.js`: Firebase setup
- `src/auth/auth.js`: sign in, sign up, logout, and password reset functions

### External Sources And Utilities

- `src/healthSource.js`: activity data from health providers or fallback logic
- `src/weatherSource.js`: weather data source
- `src/exerciseSource.js`: exercise search source
- `src/exercisesConst.js`: exercise constants
- `src/apiconfig.js`: API endpoint configuration
- `src/resolvePromise.js`: helper for promise state handling

### Theme And Assets

- `src/theme/colors.js`: app colors
- `src/theme/components.js`: reusable component styles
- `src/theme/metrics.js`: fonts, spacing, and sizing
- `src/assets/fonts/WinkyRough-Regular.ttf`: custom font
- `src/assets/fonts/Jacquard24-Regular.ttf`: custom font
