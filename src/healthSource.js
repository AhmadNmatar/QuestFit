import { Platform } from "react-native";

const ESTIMATED_KM_PER_STEP = 0.000762;

const androidPedometerState = {
  started: false,
  steps: 0,
  subscription: null,
  startedAt: null,
  error: null,
};

function startOfTodayISO() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

function startOfTodayDate() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

function nowISO() {
  return new Date().toISOString();
}

function normalizeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
/*
function loadExpoPedometer() {
  return require("expo-sensors").Pedometer;
}
*/
function buildUnavailableResult(errorMessage) {
  return {
    available: false,
    source: "manual",
    steps: 0,
    distanceKm: 0,
    lastSynced: nowISO(),
    error: errorMessage || null,
  };
}

function initAppleHealthKit(appleHealthKit, permissions) {
  return new Promise(function initPromise(resolve, reject) {
    appleHealthKit.initHealthKit(permissions, function initCallback(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function getAppleStepCount(appleHealthKit, options) {
  return new Promise(function stepPromise(resolve, reject) {
    appleHealthKit.getStepCount(options, function stepCallback(error, result) {
      if (error) {
        reject(error);
        return;
      }

      resolve(result?.value ?? 0);
    });
  });
}

function getAppleDistance(appleHealthKit, options) {
  return new Promise(function distancePromise(resolve, reject) {
    appleHealthKit.getDistanceWalkingRunning(options, function distanceCallback(error, result) {
      if (error) {
        reject(error);
        return;
      }

      resolve(result?.value ?? 0);
    });
  });
}

async function getIosActivity() {
  try {
    const appleHealthKit = require("react-native-health").default;

    if (!appleHealthKit?.Constants?.Permissions) {
      return buildUnavailableResult("Apple HealthKit module not available.");
    }

    const permissions = {
      permissions: {
        read: [
          appleHealthKit.Constants.Permissions.Steps,
          appleHealthKit.Constants.Permissions.DistanceWalkingRunning,
        ],
        write: [],
      },
    };

    await initAppleHealthKit(appleHealthKit, permissions);

    const options = {
      date: nowISO(),
      startDate: startOfTodayISO(),
      endDate: nowISO(),
    };

    const stepValue = await getAppleStepCount(appleHealthKit, options);
    const distanceValue = await getAppleDistance(appleHealthKit, options);

    return {
      available: true,
      source: "apple-healthkit",
      steps: Math.max(0, Math.floor(normalizeNumber(stepValue))),
      distanceKm: Math.max(0, normalizeNumber(distanceValue) / 1000),
      lastSynced: nowISO(),
      error: null,
    };
  } catch (error) {
    return buildUnavailableResult(error?.message || "Unable to read Apple HealthKit data.");
  }
}

async function requestPedometerPermission(Pedometer) {
  if (!Pedometer?.requestPermissionsAsync) {
    return true;
  }

  const currentPermission = Pedometer.getPermissionsAsync
    ? await Pedometer.getPermissionsAsync()
    : null;

  if (currentPermission?.granted) {
    return true;
  }

  const requestedPermission = await Pedometer.requestPermissionsAsync();
  return Boolean(requestedPermission?.granted);
}

async function getAndroidPedometerActivity() {
  try {
    const Pedometer = loadExpoPedometer();

    if (!Pedometer?.isAvailableAsync) {
      return buildUnavailableResult("Expo Pedometer module not available.");
    }

    const isAvailable = await Pedometer.isAvailableAsync();

    if (!isAvailable) {
      return buildUnavailableResult("Pedometer is not available on this device.");
    }

    const hasPermission = await requestPedometerPermission(Pedometer);

    if (!hasPermission) {
      return buildUnavailableResult("Pedometer permission denied.");
    }

    let dailySteps = 0;

    if (Pedometer.getStepCountAsync) {
      try {
        const dailyStepResult = await Pedometer.getStepCountAsync(startOfTodayDate(), new Date());
        dailySteps = normalizeNumber(dailyStepResult?.steps);
      } catch (error) {
        androidPedometerState.error = error?.message || null;
      }
    }

    if (!androidPedometerState.started && Pedometer.watchStepCount) {
      androidPedometerState.started = true;
      androidPedometerState.startedAt = nowISO();
      androidPedometerState.subscription = Pedometer.watchStepCount(function watchStepCountCB(result) {
        androidPedometerState.steps = Math.max(0, Math.floor(normalizeNumber(result?.steps)));
      });
    }

    const steps = Math.max(0, Math.floor(dailySteps || androidPedometerState.steps));

    return {
      available: true,
      source: dailySteps > 0 ? "expo-pedometer" : "expo-pedometer-live",
      steps,
      distanceKm: Math.max(0, steps * ESTIMATED_KM_PER_STEP),
      lastSynced: nowISO(),
      error: androidPedometerState.error,
    };
  } catch (error) {
    return buildUnavailableResult(error?.message || "Unable to read pedometer data.");
  }
}

async function getAndroidActivity() {
  return getAndroidPedometerActivity();
}

export async function getDailyActivityFromHealthProviders() {
  if (Platform.OS === "ios") {
    return getIosActivity();
  }

  if (Platform.OS === "android") {
    return getAndroidActivity();
  }

  return buildUnavailableResult("Health providers are only available on iOS and Android.");
}
