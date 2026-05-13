import { db } from "/src/firebaseConfig.js";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { runInAction } from "mobx";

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
      model.weather,
      model.dailyQuest,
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
          dailyQuest: model.dailyQuest,
          weather: model.weather,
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
    
    model.setReady(false);
    

    if (!uid) {
      return;
    }

    try {
      const document = doc(db, COLLECTION, uid);
      const snapshot = await getDoc(document);
      runInAction(() => {
        if (snapshot.exists()) {
          
          const data = snapshot.data();

          if (data?.dailyQuest) {
            model.setDailyQuestFromPersistenceCB(data.dailyQuest);
          } else if (data?.dailyQuests) {
            model.dailyRoutine = data.dailyQuests;
          }
          
          const today = new Date().toISOString().split("T")[0]
          if(data?.weather?.date === today) {
            model.weather = data.weather || {};
          } else {
            model.getTodayWeatherCB();
          }

          model.setHistoryFromPersistenceCB(data?.history || []);
          model.inventory = data?.inventory || model.inventory || [];
          model.character = { ...model.character, ...data?.character };
          model.activityGoal =
            data?.activityGoal || model.activityGoal || { steps: 5000, distanceKm: 0 };
          model.manualActivity =
            data?.manualActivity || model.manualActivity || { steps: 0, distanceKm: 0 };
        } else {
          model.ensureDailyQuestForTodayCB();
        }

        model.ensureDailyQuestForTodayCB();
        model.syncHistoryWithCurrentDailyQuestCB();
      })
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
        model.setReady(true);
    }

    await writeACB();
  }

  loadUserDataACB();
}

