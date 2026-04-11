import { makeAutoObservable } from "mobx";
import { items } from "/src/data/items";
import { getDailyActivityFromHealthProviders } from "./healthSource";
import { exercisesConst } from "src/exercisesConst"
import { getExercises } from "./exerciseSource";
import { resolvePromise } from "./resolvePromise"

class QuestFitModel {
  // -------------------------
  // Daily quests (core requirement)
  // -------------------------
  user = {};
  query = ""

  searchResultsPromiseState = {}

  dailyQuests = [
    { id: 1, task: "Walk 5000 steps", isChecked: false },
    { id: 2, task: "3 sets of push-ups", isChecked: false },
    { id: 3, task: "3 sets of squats", isChecked: false },
    { id: 4, task: "10 min stretching", isChecked: false },
  ];

  
  //-----------------------
  
  setCurrnetUser(user){
    this.user = user;
  }



  // -------------------------
  // History (used by your History tab)
  // -------------------------
  history = [
    {
      id: "1",
      date: "2026-03-18",
      title: "Morning Walk",
      status: "completed",
      rewardText: "Gained Leather Boots",
    },
    {
      id: "2",
      date: "2026-03-19",
      title: "5000 Steps Quest",
      status: "failed",
      rewardText: "Lost Bronze Sword",
    },
  ];

  // -------------------------
  // Inventory system
  // -------------------------
  inventory = [];

  // -------------------------
  // Character / progression
  // -------------------------
  character = {
    name: "Warrior",
    level: 1,
    xp: 0,
    xpToNext: 100,
    weight: 80,
    height: 180,
  };

  // -------------------------
  // UI state (history filtering)
  // -------------------------
  selectedHistoryDate = null;

  healthData = {
    steps: 0,
    distanceKm: 0,
    source: "manual",
    available: false,
    syncing: false,
    lastSynced: null,
    error: null,
  };

  manualActivity = {
    steps: 0,
    distanceKm: 0,
  };

  activityGoal = {
    steps: 5000,
    distanceKm: 0,
  };

  constructor() {
    makeAutoObservable(this);
  }

  get dailyActivityCB() {
    if (this.healthData.available) {
      return {
        steps: this.healthData.steps,
        distanceKm: this.healthData.distanceKm,
        source: this.healthData.source,
        available: true,
      };
    }

    return {
      steps: this.manualActivity.steps,
      distanceKm: this.manualActivity.distanceKm,
      source: "manual",
      available: false,
    };
  }

  get todayStepCountCB() {
    return this.dailyActivityCB.steps;
  }

  // -------------------------
  // Quest logic
  // -------------------------

  toggleQuest(questId) {
    const quest = this.dailyQuests.find(q => q.id === questId);

    if (quest) {
      quest.isChecked = !quest.isChecked;

      if (quest.isChecked) {
        this.character.xp += 25;

        // Add to history when completed
        this.addHistoryEntry({
          id: Date.now().toString(),
          date: this.getTodayDateCB(),
          title: quest.task,
          status: "completed",
          rewardText: "Gained 25 XP",
        });
      } else {
        this.addHistoryEntry({
          id: Date.now().toString(),
          date: this.getTodayDateCB(),
          title: quest.task,
          status: "failed",
          rewardText: "Lost progress",
        });
      }
    }
  }

  setManualActivityCB({ steps, distanceKm }) {
    this.manualActivity = {
      steps: Math.max(0, Number(steps) || 0),
      distanceKm: Math.max(0, Number(distanceKm) || 0),
    };

    this.autoCompleteStepQuestCB();
  }

  async syncDailyActivityFromDeviceACB() {
    this.healthData.syncing = true;
    this.healthData.error = null;

    const result = await getDailyActivityFromHealthProviders();

    this.healthData = {
      steps: Math.max(0, Number(result.steps) || 0),
      distanceKm: Math.max(0, Number(result.distanceKm) || 0),
      source: result.source || "manual",
      available: Boolean(result.available),
      syncing: false,
      lastSynced: result.lastSynced || new Date().toISOString(),
      error: result.error || null,
    };

    this.autoCompleteStepQuestCB();
  }

  autoCompleteStepQuestCB() {
    const stepQuest = this.dailyQuests.find(function findStepQuestCB(quest) {
      return quest.id === 1;
    });

    if (!stepQuest) {
      return;
    }

    if (!stepQuest.isChecked && this.todayStepCountCB >= this.activityGoal.steps) {
      this.toggleQuest(stepQuest.id);
    }
  }

  setSearchQuery(query) {
    this.query = query
  }

  // searches after exercises by title and uses soft search
  searchExercises(query) {
    const prms = getExercises(query)
    resolvePromise(prms, this.searchResultsPromiseState)
  }

  // Need to complete
  addExercises(exercise) {

  }

  // -------------------------
  // History logic
  // -------------------------

  addHistoryEntry(entry) {
    this.history = [...this.history, entry];
  }

  setSelectedHistoryDate(date) {
    this.selectedHistoryDate = date;
  }

  clearSelectedHistoryDate() {
    this.selectedHistoryDate = null;
  }

  // -------------------------
  // Inventory logic
  // -------------------------

  addInventoryItem(item) {
    this.inventory = [...this.inventory, item];
  }

  removeInventoryItem(itemId) {
    this.inventory = this.inventory.filter(function(item) {
      return item.id !== itemId;
    });
  }

  // -------------------------
  // Utility
  // -------------------------

  getTodayDateCB() {
    return new Date().toISOString().split("T")[0];
  }

  getItemByIdCB(itemId) {
  return items.find(function(item) {
      return item.id === itemId;
    });
  }
}

// Create ONE shared instance
const model = new QuestFitModel();

export { model };
export default model;