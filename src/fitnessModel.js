import { makeAutoObservable } from "mobx";
import { items } from "/src/data/items";

class QuestFitModel {
  // -------------------------
  // Daily quests (core requirement)
  // -------------------------
  dailyQuests = [
    { id: 1, task: "Walk 5000 steps", isChecked: false },
    { id: 2, task: "3 sets of push-ups", isChecked: false },
    { id: 3, task: "3 sets of squats", isChecked: false },
    { id: 4, task: "10 min stretching", isChecked: false },
  ];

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

  constructor() {
    makeAutoObservable(this);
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