// Persistence code here

import {db} from "/src/firebaseConfig.js"
import {doc, setDoc, getDoc, onSnapshot} from "firebase/firestore";



const COLLECTION = "users";

export function connectToPersistence(model, reaction) {
  reaction(trackDataACB, writeACB);
  reaction(trackUserACB, loadUserDataACB);

  function getDocumentId() {
    return model.user?.uid || null;
  }

  function trackDataACB() {
    return [
      model.user?.uid,
      model.dailyQuests,
      model.history,
      model.inventory,
      model.character,
      model.activityGoal,
      model.manualActivity,
    ];
  }

  function trackUserACB() {
    return model.user?.uid;
  }

  async function writeACB() {
    const uid = getDocumentId();
    if (!model.ready || !uid) return;

    try {
      const document = doc(db, COLLECTION, uid);
      await setDoc(
        document,
        {
          dailyQuests: model.dailyQuests,
          history: model.history,
          inventory: model.inventory,
          character: model.character,
          activityGoal: model.activityGoal,
          manualActivity: model.manualActivity,
        },
        { merge: true }
      );
    } catch (err) {
      console.error("Error writing data:", err);
    }
  }

  async function loadUserDataACB() {
    const uid = getDocumentId();
    model.ready = false;

    if (!uid) {
      model.ready = true;
      return;
    }

    try {
      const document = doc(db, COLLECTION, uid);
      const snapshot = await getDoc(document);

      if (snapshot.exists()) {
        const data = snapshot.data();

        if (data.dailyQuests !== undefined) model.dailyQuests = data.dailyQuests;
        if (data.history !== undefined) model.history = data.history;
        if (data.inventory !== undefined) model.inventory = data.inventory;
        if (data.character !== undefined) model.character = data.character;
        if (data.activityGoal !== undefined) model.activityGoal = data.activityGoal;
        if (data.manualActivity !== undefined) model.manualActivity = data.manualActivity;
      }
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      model.ready = true;
    }
  }

  loadUserDataACB();
}

 