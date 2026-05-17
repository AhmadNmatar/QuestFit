# QuestFit

## Short Description

QuestFit is a fitness app with a small fantasy game theme. The idea is to make daily exercise feel more fun by turning it into quests instead of just showing raw activity data. Users can complete daily tasks, gain progress on their character, and keep track of their history.

## Setup

To run this program you need to download the git repository and .env file provided in the canvas "Project submission" assignment. Then you need to make sure the .env file is properly named .env and place it in the root together with the app.json and package.json files. After this you need to remove package-lock.json and run the "npm install" command in the git bash terminal. After this the program should run using "npm run dev" in the git bash terminal. Since this is a mobile app the weather api only works on mobile. In the app sign up following the instructions and using an email.

## 3rd party components

In the history tab we used a third party component in the form of a calendar that allows for checking your quest on previous days. There you can see whether you passed or failed on any certain date. We had planned to use modules for taking the activity data like steps and distance however this wasn't possible using Expo Go, we also tried using something called pedometer, however it was removed since it only kept track off steps when the app was open making it useless. Steps and distance are therefore manual.