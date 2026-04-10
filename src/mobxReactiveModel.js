import { observable, configure, autorun, reaction } from "mobx";
import { model } from "/src/fitnessModel.js";
import { connectToPersistence } from "./firestoreModel";
import { auth } from "./firebaseConfig.js";

configure({ enforceActions: "never" });

export const reactiveModel = observable(model);

autorun(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    reactiveModel.user = user;
  });
  console.log(unsubscribe);
  return unsubscribe;
});

function getSelectedHistoryDateACB() {
  return reactiveModel.selectedHistoryDate;
}

function selectedHistoryDateSideEffectACB() {
}

reaction(getSelectedHistoryDateACB, selectedHistoryDateSideEffectACB);

connectToPersistence(reactiveModel, reaction);
