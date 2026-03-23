export const model= {
    steps: 1000,
    weight: 80,
    height: 180,
    routine: ["exercise1","exercise2","exercise3"],
}

import { makeAutoObservable } from 'mobx';

class FitnessModel {
  quests = [
    { id: 1, label: 'Walk 5000 steps', done: false },
    { id: 2, label: '3 sets of push-ups', done: false },
    { id: 3, label: '3 sets of squats', done: false },
    { id: 4, label: '10 min stretching', done: false },
  ];

  character = {
    name: 'Warrior',
    level: 1,
    xp: 0,
    xpToNext: 100,
  };

  constructor() {
    makeAutoObservable(this);
  }

  toggleQuest(id) {
    const quest = this.quests.find(q => q.id === id);
    if (quest) {
      quest.done = !quest.done;
      if (quest.done) this.character.xp += 25;
    }
  }
}

const fitnessModel = new FitnessModel();
export default fitnessModel;
