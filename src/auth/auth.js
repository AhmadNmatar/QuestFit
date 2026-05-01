import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig.js';

const COLLECTION = 'users';

function getTodayDateCB() {
  return new Date().toISOString().split('T')[0];
}

function createDefaultRoutineCB() {
  return [
    { id: 'Walk', task: 'Walk 5000 steps', isChecked: false },
    { id: 'Pushups', task: '3 sets of push-ups', isChecked: false },
    { id: 'Squats', task: '3 sets of squats', isChecked: false },
    { id: 'Stretching', task: '10 min stretching', isChecked: false },
  ];
}

function createInitialDailyQuestCB() {
  const date = getTodayDateCB();
  const routine = createDefaultRoutineCB();

  return {
    id: 'daily-' + date,
    date,
    routine,
    reward: {
      xp: 25,
      text: 'Gained 25 XP',
      status: 'in-progress',
    },
  };
}

function createInitialHistoryEntryCB(dailyQuest) {
  const completedQuestCount = dailyQuest.routine.filter((quest) => quest.isChecked).length;
  const totalQuestCount = dailyQuest.routine.length;

  return {
    id: dailyQuest.id,
    date: dailyQuest.date,
    routine: dailyQuest.routine,
    reward: dailyQuest.reward,
    title: 'Daily Routine (' + completedQuestCount + '/' + totalQuestCount + ')',
    status: 'in-progress',
    rewardText: 'Reward pending',
  };
}

export async function signUpWithEmail(email, password) {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  const dailyQuest = createInitialDailyQuestCB();
  const historyEntry = createInitialHistoryEntryCB(dailyQuest);
  const document = doc(db, COLLECTION, result.user.uid);

  await setDoc(
    document,
    {
      dailyQuest,
      dailyQuests: dailyQuest.routine,
      history: [historyEntry],
      activityGoal: { steps: 5000, distanceKm: 0 },
      manualActivity: { steps: 0, distanceKm: 0 },
    },
    { merge: true }
  );

  return result;
}

export async function signInWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logOut() {
  return signOut(auth);
}

export async function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}
