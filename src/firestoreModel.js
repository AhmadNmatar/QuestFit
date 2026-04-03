// Persistence code here

import {db, auth} from "/src/firebaseConfig.js"
import {doc, setDoc, getDoc, onSnapshot} from "firebase/firestore";
import { reactiveModel } from "./mobxReactiveModel.js";



const COLLECTION = 'users';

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
      model.ready,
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
      console.error(err);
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

        model.dailyQuests = data?.dailyQuests || model.dailyQuests;
        model.history = data?.history || model.history;
        model.inventory = data?.inventory || model.inventory;
        model.character = data?.character || model.character;
        model.activityGoal = data?.activityGoal || model.activityGoal;
        model.manualActivity = data?.manualActivity || model.manualActivity;
      }
    } catch (err) {
      console.error(err);
    } finally {
      model.ready = true;
    }
  }

  loadUserDataACB();
}
/**
 *    function setupListener() {
        const uid = getDocumentId();
        if (unsubscribeDoc) unsubscribeDoc();
        if (uid === 'anonymous') return;

        const document = doc(db, COLLECTION, uid);
        unsubscribeDoc = onSnapshot(document, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.data();
                model.currentDishId = data?.currentDish || null;
                model.dishes = data?.favoritDishes || [];
                model.numberOfGuests = data?.numOfGuestes || 2;
            }
            model.ready = true;
        });
    }

 */