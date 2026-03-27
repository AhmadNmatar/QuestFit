export const exercisesConst = [
    {
        id: 1,
        title: "Push-ups",
        musclegroup: "Upper body",
        primary_musclegroup: "Chest(pectorals)",
    },
    {
        id: 2,
        title: "Wide Push-ups",
        musclegroup: "Upper body",
        primary_musclegroup: "Chest(outer pecs)",
    },
    {
        id: 3,
        title: "Diamond Push-ups",
        musclegroup: "Upper body",
        primary_musclegroup: "Triceps",
    },
    {
        id: 4,
        title: "Pike Push-ups",
        musclegroup: "Upper body",
        primary_musclegroup: "Shoulders(deltoids)",
    },
    {
        id: 5,
        title: "Decline Push-ups",
        musclegroup: "Upper body",
        primary_musclegroup: "Upper chest",
    },
    {
        id: 6,
        title: "Tricep Dips",
        musclegroup: "Upper body",
        primary_musclegroup: "Triceps",
    },
    {
        id: 7,
        title: "Plank Shoulder Taps",
        musclegroup: "Upper body",
        primary_musclegroup: "Shoulder + Core",
    },
    {
        id: 8,
        title: "Inverted Rows",
        musclegroup: "Upper body",
        primary_musclegroup: "Upper back(rhomboids, lats)",
    },
    {
        id: 9,
        title: "Bodyweight Squats",
        musclegroup: "Lower body",
        primary_musclegroup: "Quadriceps",
    },
    {
        id: 10,
        title: "Lunges",
        musclegroup: "Lower body",
        primary_musclegroup: "Quads + Glutes",
    },
    {
        id: 11,
        title: "Glute Bridges",
        musclegroup: "Lower body",
        primary_musclegroup: "Glutes",
    },
    {
        id: 12,
        title: "Calf Raises",
        musclegroup: "Lower body",
        primary_musclegroup: "Calves",
    },
    {
        id: 13,
        title: "Wall Sit",
        musclegroup: "Lower body",
        primary_musclegroup: "Quads",
    },
    {
        id: 14,
        title: "Bulgarian Split Squats",
        musclegroup: "Lower body",
        primary_musclegroup: "Quads + Glutes",
    },
    {
        id: 15,
        title: "Hip Hinge",
        musclegroup: "Lower body",
        primary_musclegroup: "Hamstrings",
    },
    {
        id: 16,
        title: "Plank",
        musclegroup: "Core",
        primary_musclegroup: "Core(transverse abdominals)",
    },
    {
        id: 17,
        title: "Sit-ups",
        musclegroup: "Core",
        primary_musclegroup: "Upper abs",
    },
    {
        id: 18,
        title: "Leg Raises",
        musclegroup: "Core",
        primary_musclegroup: "Lower abs",
    },
    {
        id: 19,
        title: "Russian Twists",
        musclegroup: "Core",
        primary_musclegroup: "Obliques",
    },
    {
        id: 20,
        title: "Mountain Climbers",
        musclegroup: "Core",
        primary_musclegroup: "Core + Hip flexors",
    },
]

// Function from the LAB project that is used to turn this exercise list into a read only list to prevent mutation
function deepFreeze(object) {
  // Retrieve the property names defined on object
  const propNames = Object.getOwnPropertyNames(object)

  // Freeze properties before freezing self

  for (const name of propNames) {
    const value = object[name]

    if (value && typeof value === "object") {
      deepFreeze(value)
    }
  }

  return Object.freeze(object)
}

deepFreeze(exercisesConst)