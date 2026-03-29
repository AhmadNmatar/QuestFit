import { Platform } from "react-native";

function startOfTodayISO() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

function nowISO() {
  return new Date().toISOString();
}

function normalizeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function sumGoogleFitSeries(samples, key) {
  if (!Array.isArray(samples)) {
    return 0;
  }

  return samples.reduce(function providerReducer(total, providerSample) {
    const series = providerSample?.[key];

    if (!Array.isArray(series)) {
      return total;
    }

    const seriesSum = series.reduce(function dayReducer(dayTotal, dayItem) {
      return dayTotal + normalizeNumber(dayItem?.value);
    }, 0);

    return total + seriesSum;
  }, 0);
}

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

async function getAndroidActivity() {
  try {
    const googleFit = require("react-native-google-fit").default;

    if (!googleFit?.Scopes) {
      return buildUnavailableResult("Google Fit module not available.");
    }

    const authorization = await googleFit.authorize({
      scopes: [
        googleFit.Scopes.FITNESS_ACTIVITY_READ,
        googleFit.Scopes.FITNESS_LOCATION_READ,
      ],
    });

    const authorized = Boolean(authorization?.success);

    if (!authorized) {
      return buildUnavailableResult("Google Fit authorization denied.");
    }

    const options = {
      startDate: startOfTodayISO(),
      endDate: nowISO(),
      bucketUnit: "DAY",
      bucketInterval: 1,
    };

    const stepSamples = await googleFit.getDailyStepCountSamples(options);
    const distanceSamples = await googleFit.getDailyDistanceSamples(options);

    const steps = sumGoogleFitSeries(stepSamples, "steps");
    const distanceMeters = sumGoogleFitSeries(distanceSamples, "distance");

    return {
      available: true,
      source: "google-fit",
      steps: Math.max(0, Math.floor(steps)),
      distanceKm: Math.max(0, distanceMeters / 1000),
      lastSynced: nowISO(),
      error: null,
    };
  } catch (error) {
    return buildUnavailableResult(error?.message || "Unable to read Google Fit data.");
  }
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
