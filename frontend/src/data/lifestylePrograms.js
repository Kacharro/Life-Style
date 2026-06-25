export const lifestylePrograms = [
  {
    id: "lite",
    name: "Lite",
    tone: "lite",
    pace: "Soft rhythm",
    description: "A realistic starter plan for building consistency without burning out.",
    features: ["3 training days", "Balanced meals", "Gentle habit tracking"],
    overview:
      "Lite is for beginners or anyone returning after a long break. The goal is not to be perfect; the goal is to repeat simple actions long enough that they become normal.",
    goals: ["Walk 7,000 steps most days", "Eat protein at every meal", "Sleep 7 hours when possible"],
    diet: {
      calories: "Small deficit or maintenance, depending on your goal.",
      protein: "1.2 to 1.6g protein per kg of body weight.",
      hydration: "2 liters of water daily.",
      meals: [
        "Breakfast: Greek yogurt with oats, berries, chia seeds, and water.",
        "Lunch: Chicken, tofu, or beans with rice, greens, and olive oil.",
        "Dinner: Salmon, eggs, turkey, or lentils with vegetables and sweet potato.",
        "Snack: Fruit with nuts, cottage cheese, or a simple protein smoothie.",
      ],
    },
    workout: [
      {
        day: "Monday",
        title: "Foundation Strength",
        work: "Bodyweight squat 3x10, incline push-up 3x8, glute bridge 3x12, plank 3x20 seconds.",
      },
      {
        day: "Wednesday",
        title: "Cardio Base",
        work: "30 minute brisk walk, bike, or light jog at a pace where you can still talk.",
      },
      {
        day: "Friday",
        title: "Full Body Circuit",
        work: "2 rounds of step-ups, rows, dead bugs, farmer carry, and stretching.",
      },
      {
        day: "Sunday",
        title: "Recovery",
        work: "15 minutes mobility for hips, shoulders, hamstrings, and lower back.",
      },
    ],
    notes: ["Keep 1 or 2 reps in reserve on strength work.", "Add only 5 to 10 minutes or one extra set per week."],
    progress: {
      percent: 0,
      phase: "Week 1 of 6",
      intensity: "Beginner",
      workout: { completed: 0, target: 3, label: "workouts this week" },
      diet: { completed: 0, target: 14, label: "balanced meals logged" },
      hydration: { completed: 0, target: 7, label: "hydration days" },
      recovery: { completed: 0, target: 4, label: "recovery habits" },
      nextMilestone: "Complete your first workout and log your first balanced meal.",
    },
  },
  {
    id: "hard",
    name: "Hard",
    tone: "hard",
    pace: "High drive",
    description: "A structured plan for stronger training, tighter meals, and visible progress.",
    features: ["5 training days", "Macro-aware meals", "Weekly progress checks"],
    overview:
      "Hard is for people who already train or have finished a beginner phase. It adds progressive overload, planned cardio, and stricter food quality while still leaving room for recovery.",
    goals: ["Train 5 days per week", "Hit protein target daily", "Increase lifts or reps weekly"],
    diet: {
      calories: "10 to 15% calorie deficit for fat loss or slight surplus for muscle gain.",
      protein: "1.6 to 2.0g protein per kg of body weight.",
      hydration: "2.5 to 3 liters of water daily, more on cardio days.",
      meals: [
        "Breakfast: Eggs or egg whites, oats, berries, and black coffee or water.",
        "Lunch: Lean protein with quinoa or rice, large salad, avocado, and vegetables.",
        "Pre-workout: Banana or rice cakes with a protein shake if needed.",
        "Dinner: Turkey, fish, tofu, lean steak, or chicken with vegetables and complex carbs.",
        "Snack: Cottage cheese, tuna toast, Greek yogurt, or casein before bed.",
      ],
    },
    workout: [
      {
        day: "Monday",
        title: "Upper Strength",
        work: "Bench press 4x6, row 4x8, shoulder press 3x8, pulldown 3x10, curls and triceps 3x12.",
      },
      {
        day: "Tuesday",
        title: "Intervals",
        work: "8 rounds of 1 minute hard run, row, or bike with 90 seconds easy recovery.",
      },
      {
        day: "Thursday",
        title: "Lower Strength",
        work: "Squat 4x6, Romanian deadlift 4x8, split squat 3x10, hamstring curl 3x12, calves 3x15.",
      },
      {
        day: "Friday",
        title: "Hypertrophy",
        work: "Moderate full-body lifting, 3 sets of 10 to 12 reps across 6 movements.",
      },
      {
        day: "Saturday",
        title: "Conditioning",
        work: "5 rounds: kettlebell swings, push-ups, sled push or bike sprint, core carry.",
      },
    ],
    notes: ["Track weights, reps, sleep, and body weight weekly.", "Deload every 5 to 7 weeks if performance drops."],
    progress: {
      percent: 0,
      phase: "Week 1 of 8",
      intensity: "Intermediate",
      workout: { completed: 0, target: 5, label: "workouts this week" },
      diet: { completed: 0, target: 21, label: "macro-aware meals" },
      hydration: { completed: 0, target: 7, label: "hydration targets" },
      recovery: { completed: 0, target: 4, label: "mobility sessions" },
      nextMilestone: "Complete your first strength session and log your first full day of meals.",
    },
  },
  {
    id: "premium",
    name: "Premium",
    tone: "premium",
    pace: "Full support",
    description: "The most demanding plan, combining precise nutrition, strength, conditioning, and recovery.",
    features: ["6 training days", "Measured nutrition", "Recovery discipline"],
    overview:
      "Premium is for advanced users who can handle a serious schedule. It uses planned training blocks, carb timing, higher accountability, and recovery work so the harder routine remains sustainable.",
    goals: ["Train 6 days with one full rest day", "Plan meals before the day starts", "Use recovery as seriously as training"],
    diet: {
      calories: "Goal-specific calories adjusted every 2 weeks based on measurements and performance.",
      protein: "1.8 to 2.2g protein per kg of body weight.",
      hydration: "3+ liters of water daily with electrolytes around hard sessions.",
      meals: [
        "Breakfast: Measured protein source, oats or potatoes, greens, and electrolytes.",
        "Lunch: Macro-balanced meal with lean protein, vegetables, planned fats, and rice or quinoa.",
        "Pre-workout: Fast-digesting carbs plus protein 60 to 90 minutes before training.",
        "Post-workout: Lean protein with carbs to support recovery and performance.",
        "Dinner: Protein-focused meal with vegetables and carb amount based on training intensity.",
        "Evening: Casein, Greek yogurt, or eggs if protein target is not reached.",
      ],
    },
    workout: [
      {
        day: "Monday",
        title: "Heavy Push",
        work: "Bench press 5x5, overhead press 4x6, incline dumbbell press 4x8, dips 3x10, core finisher.",
      },
      {
        day: "Tuesday",
        title: "Zone 2 + Mobility",
        work: "45 minutes zone 2 cardio, then 20 minutes hips, ankles, t-spine, and shoulders.",
      },
      {
        day: "Wednesday",
        title: "Heavy Pull",
        work: "Deadlift 5x3, pull-ups 4 sets, barbell row 4x8, face pulls 3x15, loaded carries.",
      },
      {
        day: "Thursday",
        title: "Athletic Conditioning",
        work: "Sled pushes, battle ropes, medicine ball slams, farmer carries, and bike sprints for 6 rounds.",
      },
      {
        day: "Friday",
        title: "Lower Power",
        work: "Squat 5x5, Romanian deadlift 4x8, walking lunges 4x12, leg curl 3x12, calves 4x15.",
      },
      {
        day: "Saturday",
        title: "Volume Builder",
        work: "Full-body hypertrophy with controlled tempo, 8 exercises, 3 to 4 sets each.",
      },
    ],
    notes: ["Use warm-ups and cool-downs every session.", "If sleep drops below 6 hours, reduce intensity the next day.", "Review progress photos, measurements, and performance every 2 weeks."],
    progress: {
      percent: 0,
      phase: "Week 1 of 10",
      intensity: "Advanced",
      workout: { completed: 0, target: 6, label: "training sessions" },
      diet: { completed: 0, target: 30, label: "planned meals" },
      hydration: { completed: 0, target: 7, label: "hydration targets" },
      recovery: { completed: 0, target: 5, label: "recovery sessions" },
      nextMilestone: "Complete your first advanced session and prepare your first planned training-day meals.",
    },
  },
];

export function getLifestyleProgram(id) {
  return lifestylePrograms.find((program) => program.id === id) || lifestylePrograms[0];
}
