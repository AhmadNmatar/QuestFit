import { makeAutoObservable } from "mobx";
import { items } from "/src/data/items";
import { getDailyActivityFromHealthProviders } from "./healthSource";
import { exercisesConst } from "src/exercisesConst"
import { getExercises } from "./exerciseSource";
import { resolvePromise } from "./resolvePromise"

class QuestFitModel {
  completionMessages = [
    "A fine triumph. The realm grows stronger with every quest you conquer.",
    "Well fought, adventurer. Another challenge falls before you.",
    "Your legend grows. Quest complete and glory earned.",
    "A worthy feat. The guild would sing of this victory tonight.",
    "Steel and spirit prevail. Another quest has been cleared.",
    "The path ahead brightens. You have claimed another victory.",
    "Another trial is behind you. Your journey gains momentum.",
    "The quest board grows lighter. You have done well today.",
    "Fortune favors your discipline. Another challenge is complete.",
    "The kingdom salutes your effort. This quest is finished.",
    "You move with purpose and leave no quest unfinished.",
    "A strong showing. Your training is turning into legend.",
    "The bards would call this a noble victory.",
    "Your resolve holds firm. Another mission has been completed.",
    "A glorious effort. The day yields another reward.",
    "The guildmaster would be pleased. This task is done.",
    "One more quest falls before your steady hand.",
    "Courage and consistency win again. Well done.",
    "Another step on the hero's road has been taken.",
    "Your progress echoes through the hall of champions.",
  ];

  user = {};
  
  // Will in future make first a list called routine that can be called from firebase
  // and then changed into dailyQuest after checking weather and date to keep track of which routine should be shown
  dailyQuests = [
    { id: "Walk", task: "Walk 5000 steps", isChecked: false },
    { id: "Pushups", task: "3 sets of push-ups", isChecked: false },
    { id: "Squats", task: "3 sets of squats", isChecked: false },
    { id: "Stretching", task: "10 min stretching", isChecked: false },
  ];

  setCurrentUser(user){
    this.user = user;
  }

  searchResultsPromiseState = {};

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

  inventory = [];

  character = {
    name: "Warrior",
    level: 1,
    xp: 0,
    xpToNext: 100,
    weight: 80,
    height: 180,
  };

  selectedHistoryDate = null;

  completionToast = null;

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
    this.searchResultsPromiseState = {};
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

  toggleQuest(questId) {
    const quest = this.getQuestByIdCB(questId);

    if (!quest) {
      return;
    }

    this.setQuestCheckedCB(questId, !quest.isChecked);
  }

  setManualActivityCB({ steps, distanceKm }) {
    this.manualActivity = {
      steps: Math.max(0, Number(steps) || 0),
      distanceKm: Math.max(0, Number(distanceKm) || 0),
    };

    this.autoCompleteStepQuestCB();
  }

  getRunGoalCB() {
    const completedRuns = this.history.filter(function countRunsCB(entry) {
      return entry.type === "run" && entry.status === "completed";
    }).length;

    return 10 + completedRuns * 5;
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
      return quest.id === "Walk";
    });

    if (!stepQuest) {
      return;
    }

    const shouldBeChecked = this.todayStepCountCB >= this.activityGoal.steps;
    this.setQuestCheckedCB(stepQuest.id, shouldBeChecked, false);
  }

  setQuestCheckedCB(questId, isChecked, shouldAddHistory = true) {
    const quest = this.getQuestByIdCB(questId);

    if (!quest || quest.isChecked === isChecked) {
      return;
    }

    this.dailyQuests = this.dailyQuests.map(function updateQuestCB(currentQuest) {
      if (currentQuest.id !== questId) {
        return currentQuest;
      }

      return {
        ...currentQuest,
        isChecked,
      };
    });

    this.updateCharacterProgressCB();

    if (shouldAddHistory) {
      this.addHistoryEntry({
        id: Date.now().toString(),
        date: this.getTodayDateCB(),
        title: quest.task,
        status: isChecked ? "completed" : "failed",
        rewardText: isChecked ? "Gained 25 XP" : "Lost progress",
        type: quest.type || "exercise",
      });
    }

    if (isChecked) {
      this.setCompletionToastCB(quest.task);
    }
  }

  updateCharacterProgressCB() {
    const completedQuestCount = this.dailyQuests.filter(function countCompletedCB(quest) {
      return quest.isChecked;
    }).length;

    const xpPerQuest = 25;
    const xpToNext = this.character.xpToNext || 100;
    const totalXp = completedQuestCount * xpPerQuest;
    const level = Math.floor(totalXp / xpToNext) + 1;
    const xpIntoLevel = totalXp % xpToNext;

    this.character = {
      ...this.character,
      xp: xpIntoLevel,
      level,
      totalXp,
    };

    // Auto-unlock items from src/data/items.js when totalXp reaches item.xp threshold
    const unlockableItems = items.filter(item => 
      this.character.totalXp >= (item.xp || 0) && 
      !this.inventory.some(inv => inv.id === item.id)
    );
    unlockableItems.forEach(item => {
      this.addInventoryItem(item);
    });
  }

  setCompletionToastCB(taskName) {
    const randomIndex = Math.floor(Math.random() * this.completionMessages.length);
    const randomMessage = this.completionMessages[randomIndex];

    this.completionToast = {
      id: Date.now(),
      title: "Quest Complete",
      task: taskName,
      message: randomMessage,
    };
  }

  clearCompletionToastCB() {
    this.completionToast = null;
  }

  setSearchQuery(query) {
    this.query = query
  }

  searchExercises(query) {
    const prms = getExercises(query)
    resolvePromise(prms, this.searchResultsPromiseState)
  }

  addExercises(exercise) {
    const isRun = exercise.name.toLowerCase().includes("run");

    const item = {
      id: exercise.name,
      task: isRun
        ? `Run for ${this.getRunGoalCB()} minutes`
        : `3 sets of ${exercise.name}`,
      isChecked: false,
      type: isRun ? "run" : "exercise",
    };

    this.dailyQuests = [...this.dailyQuests, item];
  }

  addHistoryEntry(entry) {
    this.history = [...this.history, entry];
  }

  setSelectedHistoryDate(date) {
    this.selectedHistoryDate = date;
  }

  clearSelectedHistoryDate() {
    this.selectedHistoryDate = null;
  }

  addInventoryItem(item) {
    this.inventory = [...this.inventory, item];
  }

  removeInventoryItem(itemId) {
    this.inventory = this.inventory.filter(function(item) {
      return item.id !== itemId;
    });
  }

  removeExercise(questId) {
    this.dailyQuests = this.dailyQuests.filter(function removeQuestCB(quest) {
      return quest.id !== questId;
    });

    this.updateCharacterProgressCB();
  }

  getTodayDateCB() {
    return new Date().toISOString().split("T")[0];
  }

  getQuestByIdCB(questId) {
    return this.dailyQuests.find(function findQuestByIdCB(quest) {
      return quest.id === questId;
    });
  }

  getItemByIdCB(itemId) {
  return items.find(function(item) {
      return item.id === itemId;
    });
  }
}

const model = new QuestFitModel();

export { model };
export default model;
