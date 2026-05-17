import { makeAutoObservable, action, runInAction } from "mobx";
import { items } from "/src/data/items";
import { getDailyActivityFromHealthProviders } from "./healthSource";
import { getExercises } from "./exerciseSource";
import { resolvePromise } from "./resolvePromise";
import { getLocation, getWeather } from "./weatherSource"
import { Platform } from 'react-native';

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

  user = null;
  ready = false;
  query = "";

  routineTemplate = this.createDefaultRoutineCB();

  dailyQuest = this.createDailyQuestForDateCB(this.getTodayDateCB());

  history = [];

  searchResultsPromiseState = {};

  inventory = [];

  weather = {
    weather: [],
    date: null,
  };

  character = {
    name: "Warrior",
    level: 1,
    xp: 0,
    xpToNext: 100,
    totalXp: 0,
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
    makeAutoObservable(this, {
      setReady: action,
      setWeather: action,
      setHealthData: action,
      setInventory: action,
      setCharacter: action,
      setActivityGoal: action,
      setManualActivity: action,
      setSearchResultsPromiseState: action,
    });
    this.syncHistoryWithCurrentDailyQuestCB();

    if (typeof globalThis !== "undefined") {
      globalThis.model = this;
    }
  }

  setReady(value) {
    this.ready = value
  }

  setWeather(data) {
    this.weather = data
  }

  setHealthData(data) {
    this.healthData = data
  }

  setInventory(items) {
    this.inventory = items
  }

  setCharacter(c) {
    this.character = c
  }

  setActivityGoal(goal) {
    this.activityGoal = goal
  }

  setManualActivity(a) {
    this.manualActivity = a
  }

  setSearchResultsPromiseState(result) {
    this.searchResultsPromiseState = result
  }

  get dailyRoutine() {
    return this.dailyQuest?.routine || [];
  }

  set dailyRoutine(routine) {
    this.dailyQuest = {
      ...(this.dailyQuest || this.createDailyQuestForDateCB(this.getTodayDateCB())),
      date: this.dailyQuest?.date || this.getTodayDateCB(),
      routine: this.cloneRoutineCB(routine),
      reward: {
        ...(this.dailyQuest?.reward || {}),
        status: this.getDailyQuestStatusCB(this.cloneRoutineCB(routine)),
      },
    };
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

  get currentStreakCB() {
    const completedByDate = new Map();
    const statusByDate = new Map();

    this.history.forEach(function mapCompletedHistoryCB(entry) {
      if (!entry?.date) {
        return;
      }

      completedByDate.set(entry.date, isEntryCompletedCB(entry));
      statusByDate.set(entry.date, entry.status || entry.reward?.status || null);
    });

    if (this.dailyQuest?.date) {
      completedByDate.set(this.dailyQuest.date, isEntryCompletedCB(this.dailyQuest));
      statusByDate.set(this.dailyQuest.date, this.dailyQuest.reward?.status || null);
    }

    let streak = 0;
    let currentDate = this.getTodayDateCB();

    if (!completedByDate.get(currentDate)) {
      if (statusByDate.get(currentDate) === "failed") {
        return 0;
      }

      currentDate = getPreviousDateCB(currentDate);
    }

    while (completedByDate.get(currentDate)) {
      streak += 1;
      currentDate = getPreviousDateCB(currentDate);
    }

    return streak;
  }

  setCurrentUser(user) {
    runInAction(() => {
      if (this.user !== user && user) {
        // Reset user-specific data when switching to a new user
        this.query = "";
        this.searchResultsPromiseState = {};
        this.inventory = [];
        this.weather = {
          weather: [],
          date: null,
        },
        this.character = {
          name: "Warrior",
          level: 1,
          xp: 0,
          xpToNext: 100,
          totalXp: 0,
          weight: 80,
          height: 180,
        };
        this.history = [];
        this.dailyQuest = this.createDailyQuestForDateCB(this.getTodayDateCB());
        this.selectedHistoryDate = null;
        this.completionToast = null;
        this.healthData = {
          steps: 0,
          distanceKm: 0,
          source: "manual",
          available: false,
          syncing: false,
          lastSynced: null,
          error: null,
        };
        this.manualActivity = {
          steps: 0,
          distanceKm: 0,
        };
        this.activityGoal = {
          steps: 5000,
          distanceKm: 0,
        };
        this.routineTemplate = this.createDefaultRoutineCB();
      }
    })
    this.user = user;
  }

  createDefaultRoutineCB() {
    return [
      { id: "Walk", task: "Walk 5000 steps", isChecked: false },
      { id: "Pushups", task: "3 sets of push-ups", isChecked: false },
      { id: "Squats", task: "3 sets of squats", isChecked: false },
      { id: "Stretching", task: "10 min stretching", isChecked: false },
    ];
  }

  cloneRoutineCB(routine) {
    return (routine || []).map(function cloneQuestCB(quest) {
      return {
        id: quest.id,
        task: quest.task,
        isChecked: Boolean(quest.isChecked),
      };
    });
  }

  createDailyQuestForDateCB(date, routine) {
    const normalizedRoutine = this.cloneRoutineCB(
      routine || this.routineTemplate || this.createDefaultRoutineCB()
    );

    return {
      id: "daily-" + date,
      date,
      routine: normalizedRoutine,
      reward: {
        xp: 25,
        text: "Gained 25 XP",
        status: this.getDailyQuestStatusCB(normalizedRoutine),
      },
    };
  }

  getDailyQuestStatusCB(routine) {
    const quests = routine || [];

    if (!quests.length) {
      return "in-progress";
    }

    const completedQuestCount = quests.filter(function isCompletedCB(quest) {
      return quest.isChecked;
    }).length;

    if (completedQuestCount === quests.length) {
      return "completed";
    }

    return "in-progress";
  }

  buildHistoryEntryFromDailyQuestCB(dailyQuest) {
    const routine = this.cloneRoutineCB(dailyQuest?.routine || []);
    const completedQuestCount = routine.filter(function countCompletedCB(quest) {
      return quest.isChecked;
    }).length;
    const totalQuestCount = routine.length;

    const forcedStatus = dailyQuest?.reward?.status === "failed" ? "failed" : null;
    const status = forcedStatus || this.getDailyQuestStatusCB(routine);

    return {
      id: dailyQuest?.id || "daily-" + (dailyQuest?.date || this.getTodayDateCB()),
      date: dailyQuest?.date || this.getTodayDateCB(),
      routine,
      reward: {
        xp: status === "failed" ? 0 : dailyQuest?.reward?.xp || 25,
        text: status === "failed" ? "Failed" : dailyQuest?.reward?.text || "Gained 25 XP",
        status,
      },
      title: "Daily Routine (" + completedQuestCount + "/" + totalQuestCount + ")",
      status,
      rewardText:
        status === "completed"
          ? dailyQuest?.reward?.text || "Gained 25 XP"
          : status === "failed"
            ? "Failed"
            : "Reward pending",
    };
  }

  upsertHistoryEntryCB(entry) {
    const existingIndex = this.history.findIndex(function findByDateCB(currentEntry) {
      return currentEntry.date === entry.date;
    });

    if (existingIndex < 0) {
      this.history = [...this.history, entry].sort(function byDateAscendingCB(a, b) {
        if (a.date < b.date) {
          return -1;
        }

        if (a.date > b.date) {
          return 1;
        }

        return 0;
      });
      return;
    }

    this.history = this.history.map(function replaceByDateCB(currentEntry, index) {
      if (index !== existingIndex) {
        return currentEntry;
      }

      return {
        ...currentEntry,
        ...entry,
      };
    });
  }

  syncHistoryWithCurrentDailyQuestCB() {
    if (!this.dailyQuest?.date) {
      return;
    }

    const entry = this.buildHistoryEntryFromDailyQuestCB(this.dailyQuest);
    this.upsertHistoryEntryCB(entry);
  }

  markHistoryDateFailedCB(date) {
    this.upsertHistoryEntryCB({
      id: "daily-" + date,
      date,
      routine: [],
      reward: {
        xp: 0,
        text: "Failed",
        status: "failed",
      },
      title: "Daily Routine",
      status: "failed",
      rewardText: "Failed",
    });
  }

  ensureDailyQuestForTodayCB() {
    const today = this.getTodayDateCB();

    if (!this.dailyQuest?.date) {
      this.dailyQuest = this.createDailyQuestForDateCB(today);
      this.syncHistoryWithCurrentDailyQuestCB();
      return;
    }

    if (this.dailyQuest.date === today) {
      this.syncHistoryWithCurrentDailyQuestCB();
      return;
    }

    if (this.getDailyQuestStatusCB(this.dailyQuest.routine) !== "completed") {
      this.dailyQuest = {
        ...this.dailyQuest,
        reward: {
          ...this.dailyQuest.reward,
          xp: 0,
          text: "Failed",
          status: "failed",
        },
      };
    }

    this.syncHistoryWithCurrentDailyQuestCB();

    const nextRoutine = this.dailyRoutine.map(function resetCheckedCB(quest) {
      return {
        ...quest,
        isChecked: false,
      };
    });

    this.dailyQuest = this.createDailyQuestForDateCB(today, nextRoutine);
    this.syncHistoryWithCurrentDailyQuestCB();

    this.manualActivity = {
      steps: 0,
      distanceKm: 0,
    };
  }

  setDailyQuestFromPersistenceCB(persistedDailyQuest) {
    if (!persistedDailyQuest?.date) {
      return;
    }

    this.dailyQuest = this.createDailyQuestForDateCB(
      persistedDailyQuest.date,
      persistedDailyQuest.routine
    );
  }

  setHistoryFromPersistenceCB(persistedHistory) {
    const rawHistory = Array.isArray(persistedHistory) ? persistedHistory : [];

    this.history = rawHistory
      .map((entry) => {
        if (entry?.routine && entry?.date) {
          return this.buildHistoryEntryFromDailyQuestCB({
            id: entry.id,
            date: entry.date,
            routine: entry.routine,
            reward: entry.reward,
          });
        }

        if (!entry?.date) {
          return null;
        }

        return {
          id: entry.id || "daily-" + entry.date,
          date: entry.date,
          title: entry.title || "Daily Routine",
          status: entry.status || "in-progress",
          rewardText: entry.rewardText || "Reward pending",
          routine: this.cloneRoutineCB(entry.routine || []),
          reward: {
            xp: entry.reward?.xp || 25,
            text: entry.reward?.text || entry.rewardText || "Gained 25 XP",
            status: entry.status || "in-progress",
          },
        };
      })
      .filter(Boolean);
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

  async syncDailyActivityFromDeviceACB() {
    runInAction(() => {
      this.healthData.syncing = true;
      this.healthData.error = null;
    })
    const result = {
      available: false,
      source: "manual",
      steps: 0,
      distanceKm: 0,
      lastSynced: new Date().toISOString(),
      error: "google fit and health kit only works in specialized environment we couldn't get to work expo" || null,
    }
  //const result = await getDailyActivityFromHealthProviders();

    this.setHealthData({
      steps: Math.max(0, Number(result.steps) || 0),
      distanceKm: Math.max(0, Number(result.distanceKm) || 0),
      source: result.source || "manual",
      available: Boolean(result.available),
      syncing: false,
      lastSynced: result.lastSynced || new Date().toISOString(),
      error: result.error || null,
    });

    this.autoCompleteStepQuestCB();
  }

  autoCompleteStepQuestCB() {
    const stepQuest = this.dailyRoutine.find(function findStepQuestCB(quest) {
      return quest.id === "Walk";
    });

    if (!stepQuest) {
      return;
    }

    const shouldBeChecked = this.todayStepCountCB >= this.activityGoal.steps;
    this.setQuestCheckedCB(stepQuest.id, shouldBeChecked, false);
  }

  setQuestCheckedCB(questId, isChecked) {
    const quest = this.getQuestByIdCB(questId);

    if (!quest || quest.isChecked === isChecked) {
      return;
    }

    if(quest.id === "Walk" && isChecked && !this.healthData.available){
      this.updateManualStepDistance();
    }

    this.dailyRoutine = this.dailyRoutine.map(function updateQuestCB(currentQuest) {
      if (currentQuest.id !== questId) {
        return currentQuest;
      }

      return {
        ...currentQuest,
        isChecked,
      };
    });
    if(isChecked) this.updateCharacterProgressCB("completed");
    else this.updateCharacterProgressCB("unCompleted");
    this.syncHistoryWithCurrentDailyQuestCB();

    if (isChecked) {
      this.setCompletionToastCB(quest.task);
    }
  }

  updateManualStepDistance(){
    this.manualActivity = {
      ...this.manualActivity,
      steps: 5000,
    };
  }

  updateCharacterProgressCB(questHandle) {
    const completedQuestCount = this.dailyRoutine.filter(function countCompletedCB(quest) {
      return quest.isChecked;
    }).length;

    const xpPerQuest = 25;
    const xpToNext = this.character.xpToNext || 100;
    const xpIntoLevel = this.character.totalXp % xpToNext;

    if(questHandle === "completed") {
      let level = this.character.level
      console.log(level)
      if (xpIntoLevel === 75) {
        level = level + 1
      }
      console.log(level)
      const totalXp = this.character.totalXp + xpPerQuest
      this.character = {
        ...this.character,
        xp: (xpIntoLevel + xpPerQuest) % xpToNext,
        level,
        totalXp,
      };
      console.log(this.character.level)

      const unlockableItems = items.filter(
        (item) =>
          this.character.totalXp >= (item.xp || 0) &&
          !this.inventory.some((inv) => inv.id === item.id)
      );

      unlockableItems.forEach((item) => {
        this.addInventoryItem(item);
      });
    }

    if(questHandle === "unCompleted") {
      let level = this.character.level
      if (xpIntoLevel === 0) { 
        level = level - 1
      }
      const totalXp = this.character.totalXp - xpPerQuest
      this.character = {
        ...this.character,
        xp: (xpIntoLevel + 75) % xpToNext,
        level,
        totalXp,
      };
    }

    if(questHandle === "xpBoost") {
      let level = this.character.level
      if (this.character.xp >= 100) { 
        level++ 
      }
      const totalXp = this.character.totalXp + (this.character.xp/2)
      this.character = {
        ...this.character,
        xp: this.character.xp % xpToNext,
        level,
        totalXp,
      };
    }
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
    this.query = query;
  }

  searchExercises(query) {
    const prms = getExercises(query);
    resolvePromise(prms, this.searchResultsPromiseState);
  }

  addExercises(exercise) {
    const item = {
      id: exercise.id || exercise.name,
      task: exercise.task || `3 sets of ${exercise.name}`,
      isChecked: false,
      type: exercise.type || "exercise",
    };

    this.dailyRoutine = [...this.dailyRoutine, item];
    this.routineTemplate = this.cloneRoutineCB(this.dailyRoutine);
    this.syncHistoryWithCurrentDailyQuestCB();
  }

  addHistoryEntry(entry) {
    if (entry?.date && entry?.routine) {
      this.upsertHistoryEntryCB(this.buildHistoryEntryFromDailyQuestCB(entry));
      return;
    }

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
    this.inventory = this.inventory.filter(function removeByIdCB(item) {
      return item.id !== itemId;
    });
  }

  useItemCB(itemId) {
    const item = this.inventory.find(function findItemCB(invItem) {
      return invItem.id === itemId;
    });

    if (!item) {
      return;
    }

    if (item.type === "Rest") {
      this.dailyRoutine = this.dailyRoutine.map(function markAllDoneCB(quest) {
        return {
          ...quest,
          isChecked: true,
        };
      });

      this.updateCharacterProgressCB();
      this.syncHistoryWithCurrentDailyQuestCB();
      this.setCompletionToastCB(`Used ${item.name} - Day rested!`);
    }

    if (item.type === "XPBoost") {
      this.character = {
        ...this.character,
        xp: this.character.xp * 2,
      };

      this.updateCharacterProgressCB("xpBoost");
      this.syncHistoryWithCurrentDailyQuestCB();
      this.setCompletionToastCB(`Used ${item.name} - XP doubled!`);
    }

    if (item.type === "StreakProtector") {
      this.dailyRoutine = this.dailyRoutine.map(function markAllDoneCB(quest) {
        return {
          ...quest,
          isChecked: true,
        };
      });

      this.updateCharacterProgressCB();
      this.syncHistoryWithCurrentDailyQuestCB();
      this.setCompletionToastCB(`Used ${item.name} - Streak protected!`);
    }

    if (item.type === "LevelUp") {
      const xpToNext = this.character.xpToNext || 100;
      this.character = {
        ...this.character,
        xp: this.character.xp,
        level: this.character.level + 1,
        totalXp: (this.character.totalXp || 0) + xpToNext,
      };

      this.updateCharacterProgressCB();
      this.syncHistoryWithCurrentDailyQuestCB();
      this.setCompletionToastCB(`Used ${item.name} - Level up! Now level ${this.character.level}!`);
    }

    this.removeInventoryItem(itemId);
  }

  removeExercise(questId) {
    if(questId === "Walk" || questId === "Stretching") {
      return
    }
    this.dailyRoutine = this.dailyRoutine.filter(function removeQuestCB(quest) {
      return quest.id !== questId;
    });

    this.updateCharacterProgressCB();
  }

  async getTodayWeatherCB() {
    if(Platform.OS === 'web') {
      this.setWeather({
        weather: [],
        date: null,
      })
      return
    }
      
    const response = await getLocation().then(getWeather)
    const weatherArray = response?.current?.weather_descriptions
    const today = new Date().toISOString().split("T")[0]
    const weatherData = {
       weather: weatherArray,
       date: today,
    }
    this.setWeather(weatherData)
  }

  getTodayDateCB() {
    return new Date().toISOString().split("T")[0];
  }

  getQuestByIdCB(questId) {
    return this.dailyRoutine.find(function findQuestByIdCB(quest) {
      return quest.id === questId;
    });
  }

  getItemByIdCB(itemId) {
    return items.find(function findItemByIdCB(item) {
      return item.id === itemId;
    });
  }
}

function isEntryCompletedCB(entry) {
  if (entry?.status === "completed" || entry?.reward?.status === "completed") {
    return true;
  }

  const routine = entry?.routine || [];

  return routine.length > 0 && routine.every(function allTasksCompletedCB(quest) {
    return Boolean(quest.isChecked);
  });
}

function getPreviousDateCB(dateText) {
  const date = new Date(dateText + "T00:00:00.000Z");
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().split("T")[0];
}

const model = new QuestFitModel();

export { model };
export default model;
