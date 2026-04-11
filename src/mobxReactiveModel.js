import { observable, configure, autorun, reaction } from "mobx";
import { model } from "/src/fitnessModel.js";
import { connectToPersistence } from "./firestoreModel";
import { auth } from "./firebaseConfig.js";

configure({ enforceActions: "never" });

export const reactiveModel = observable(model);
//window.myModel= reactiveModel;
// Auth state listener
autorun(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    reactiveModel.user = user;
  });
  return unsubscribe;
});

// -------------------------
// History date reaction
// -------------------------

function getSelectedHistoryDateACB() {
  return reactiveModel.selectedHistoryDate;
}

function selectedHistoryDateSideEffectACB() {
  // Placeholder for future side effects when selected history date changes
  // For example:
  // - fetch history for a specific date from Firebase
  // - log analytics
  // - trigger additional filtering logic
}

reaction(getSelectedHistoryDateACB, selectedHistoryDateSideEffectACB);

// pass the reactive model + the MobX watcher function
connectToPersistence(reactiveModel, reaction);// We will make model reactive here after making model
reactiveModel.searchExercises("")
