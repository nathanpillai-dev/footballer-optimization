/* =====================================================
   data.js
   All advice content lives here, separate from the logic.
   To change what the tool says, edit this file only.
   ===================================================== */

/* ---------- 1. AGE BANDS (safety rules for strength work) ---------- */
const AGE_BANDS = {
  "12-14": {
    sets: "2 sets of 8-10 reps",
    note: "Bodyweight only. Focus on good technique, not on how many reps you can do."
  },
  "15-17": {
    sets: "3 sets of 8-12 reps",
    note: "Bodyweight plus light resistance bands. Only add weights with a coach watching."
  },
  "18-20": {
    sets: "3 sets of 8-12 reps",
    note: "Add resistance gradually. Keep your technique strong before adding more weight."
  }
};

/* ---------- 2. WEEKLY TEMPLATES (by training days per week, 1 to 7) ---------- */
// "core" slots rotate through CORE_TYPES from week to week.
// "recovery" slots stay as recovery every week.
const CORE_TYPES = ["strength", "speed", "endurance", "agility"];

const WEEK_TEMPLATES = {
  1: [
    { day: "Saturday", type: "core" }
  ],
  2: [
    { day: "Monday", type: "core" },
    { day: "Thursday", type: "core" }
  ],
  3: [
    { day: "Monday", type: "core" },
    { day: "Wednesday", type: "core" },
    { day: "Saturday", type: "core" }
  ],
  4: [
    { day: "Monday", type: "core" },
    { day: "Tuesday", type: "core" },
    { day: "Thursday", type: "core" },
    { day: "Saturday", type: "core" }
  ],
  5: [
    { day: "Monday", type: "core" },
    { day: "Tuesday", type: "core" },
    { day: "Wednesday", type: "core" },
    { day: "Friday", type: "core" },
    { day: "Saturday", type: "recovery" }
  ],
  6: [
    { day: "Monday", type: "core" },
    { day: "Tuesday", type: "core" },
    { day: "Wednesday", type: "core" },
    { day: "Thursday", type: "recovery" },
    { day: "Friday", type: "core" },
    { day: "Saturday", type: "core" }
  ],
  7: [
    { day: "Monday", type: "core" },
    { day: "Tuesday", type: "core" },
    { day: "Wednesday", type: "recovery" },
    { day: "Thursday", type: "core" },
    { day: "Friday", type: "core" },
    { day: "Saturday", type: "core" },
    { day: "Sunday", type: "recovery" }
  ]
};

/* ---------- 2b. FOUR-WEEK PROGRESSION ---------- */
const WEEK_PHASES = [
  {
    week: 1,
    name: "Foundation",
    note: "Take it easy and learn each exercise. Aim for about 6 out of 10 effort and stop each exercise while it still feels comfortable."
  },
  {
    week: 2,
    name: "Build",
    note: "Add one extra round to each speed, endurance and agility drill. Aim for about 7 out of 10 effort. For strength, follow the sets in your age guide and make your reps slower and cleaner."
  },
  {
    week: 3,
    name: "Push",
    note: "Add one more round to each speed, endurance and agility drill and shorten your rests by 10 seconds. Aim for about 8 out of 10 effort, but keep your technique clean. For strength, follow your age guide."
  },
  {
    week: 4,
    name: "Lighter week",
    note: "Go back to the Week 1 amounts so your body can recover and come back stronger. After this week, start again from Week 1 and add a little more if it felt easy."
  }
];

/* ---------- 3. SESSIONS THAT ARE THE SAME FOR EVERY POSITION ---------- */
const SHARED_SESSIONS = {
  recovery: {
    title: "Recovery",
    focus: "Help your body repair and adapt",
    exercises: [
      { name: "Easy walk or light jog", detail: "1 session of 10-15 minutes at a pace where you can chat. No rest needed." },
      { name: "Leg stretches", detail: "Hamstrings, quads, calves and hip flexors. Hold each for 30 seconds, 2 rounds per leg." },
      { name: "Mobility moves", detail: "Leg swings and hip circles, 10 each side, 2 rounds. Rest 30 seconds between rounds." }
    ]
  }
};

/* ---------- 4. HYDRATION ---------- */
// Fluid per 20 minutes = baseMl + mlPerKg x (weight - baseKg), kept between minMl and maxMl.
// baseKg and baseMl come from the American Academy of Pediatrics guide
// (150 ml for 40 kg, 250 ml for 60 kg).
// The climate factors (0.8, 1.0, 1.2) are an approximation: sweat loss rises with heat,
// but the sources do not give an exact percentage.
const DEFAULT_CLIMATE = "warm";

const HYDRATION = {
  baseKg: 40,
  baseMl: 150,
  mlPerKg: 5,
  minMl: 100,
  maxMl: 400,
  hotMaxMl: 500,
  climates: {
    cool: {
      factor: 0.8,
      note: "In cool weather you still sweat, so keep drinking at breaks even if you do not feel thirsty."
    },
    warm: {
      factor: 1.0,
      note: "In warm weather, bring your bottle to every session and drink at every break."
    },
    hot: {
      factor: 1.2,
      note: "In hot and humid weather you sweat more. Drink a little more than usual, take extra water breaks in the shade, and eat something salty after training. If you feel dizzy, sick or get a bad headache, stop and tell your coach straight away."
    }
  },
  general: [
    "Check your urine colour before training. Pale yellow, like lemonade, means you are well hydrated. Dark yellow or orange means you need to drink more.",
    "Start drinking early. Many young players begin training already short of fluid, and relying on thirst alone usually means you only replace about half of what you sweat out.",
    "Drink at any break in play, and keep drinking steadily for the hour after training."
  ],
  source: "American Academy of Pediatrics (2000), Climatic Heat Stress and the Exercising Child and Adolescent, Pediatrics 106: 158-159; Laitano, Runco & Baker (2014), Gatorade Sports Science Institute SSE #128; Bergeron (2016), Gatorade Sports Science Institute SSE #158. Sweat rates differ between players, so the amount is a guide."
};

/* ---------- 5. DIET (shared meals, each position adds one focus line) ---------- */
// "ideas" can be one text for everybody, or one text for each food type.
const DEFAULT_FOOD = "everything";

const DIET_SHARED = {
  meals: [
    {
      when: "Day before a match",
      ideas: {
        everything: "Pasta, rice or potatoes with a protein such as chicken, eggs, fish or lentils, plus vegetables.",
        "no-fish": "Pasta, rice or potatoes with a protein such as chicken, eggs, lentils or paneer, plus vegetables.",
        eggs: "Pasta, rice or potatoes with a protein such as eggs, dal, paneer or curd, plus vegetables.",
        vegetarian: "Pasta, rice or potatoes with a protein such as dal, paneer, chickpeas, rajma or curd, plus vegetables."
      }
    },
    {
      when: "At least 3 hours before kick-off",
      ideas: {
        everything: "A balanced meal, such as rice with chicken and vegetables, or a sandwich with fruit. Keep it low in grease.",
        "no-fish": "A balanced meal, such as rice with chicken and vegetables, or a sandwich with eggs and fruit. Keep it low in grease.",
        eggs: "A balanced meal, such as rice with dal and vegetables, or an egg sandwich with fruit. Keep it low in grease.",
        vegetarian: "A balanced meal, such as rice with dal and vegetables, or a paneer sandwich with fruit. Keep it low in grease."
      }
    },
    {
      when: "In the last hour before kick-off",
      ideas: "Only a light carbohydrate snack, such as a banana or a cereal bar. Avoid heavy, greasy or high-protein foods, which digest slowly. Skip caffeinated energy drinks."
    },
    {
      when: "Within an hour after training or a match",
      ideas: {
        everything: "Protein and carbohydrate, such as milk and a banana, eggs on toast, or rice with dal or chicken.",
        "no-fish": "Protein and carbohydrate, such as milk and a banana, eggs on toast, or rice with dal or chicken.",
        eggs: "Protein and carbohydrate, such as milk and a banana, eggs on toast, or rice with dal.",
        vegetarian: "Protein and carbohydrate, such as milk and a banana, curd with fruit, a paneer wrap, or rice with dal."
      }
    },
    {
      when: "Every day",
      ideas: "Three regular meals with fruit and vegetables. Do not skip breakfast."
    }
  ],
  tips: [
    "You are still growing, so eat regular meals. Do not cut food to lose weight.",
    "Limit fizzy drinks, sweets and fried food, especially before a match."
  ],
  foodTips: {
    everything: [],
    "no-fish": [],
    eggs: [
      "Combine foods like rice with dal, or roti with curd, and spread your protein across the day instead of eating it all in one or two meals.",
      "Vegetarian players should speak to a sports dietitian to make sure all their nutritional needs are met."
    ],
    vegetarian: [
      "Combine foods like rice with dal, or roti with curd, and spread your protein across the day instead of eating it all in one or two meals.",
      "Vegetarian players should speak to a sports dietitian to make sure all their nutritional needs are met."
    ]
  },
  source: "Sports Dietitians Australia, Fuelling Active Kids: Junior Soccer Player, a guide for parents, coaches and team managers."
};

/* ---------- 5a. NUTRITION SETTINGS ---------- */
// From our nutrition expert, who has confirmed these figures.
const NUTRITION = {
  carbPct: [45, 65],
  proteinPct: 25,
  fatPct: [10, 30],   // 100 minus carbohydrate and protein
  note: "This is a rough estimate of what a growing player needs for training and growth. It is not a weight-loss target. Do not cut food to lose weight.",
  source: "Institute of Medicine (2005), Dietary Reference Intakes for Energy, Carbohydrate, Fat, Protein. Equations as given by our nutrition expert."
};

/* ---------- 5b. BMI NOTES (shown at the top of the Diet tab) ---------- */
// BMI is only a rough guide for teenagers, so these limits are deliberately
// extreme and the notes never tell a player to eat less.
const BMI_LIMITS = { low: 16, high: 28 };

const BMI_NOTES = {
  low: "Based on your height and weight, you may need to eat more to fuel training and growth. Add one or two extra snacks a day, such as a banana with peanut butter, milk, nuts, or an extra serving of rice and dal. If you often feel tired or have lost weight without trying, talk to a doctor or dietitian.",
  high: "Whatever your size, you need regular meals to fuel training and growth. Focus on food quality: more fruit, vegetables and wholegrains, and fewer fried and sugary foods. Do not skip meals or cut your food to change your weight. If you are worried about your weight, talk to a doctor or dietitian."
};

/* ---------- 6. INJURY PREVENTION (shared warm-up, each position adds its risks) ---------- */
const INJURY_SHARED = {
  evidence: "In controlled trials, teams that used the FIFA 11+ warm-up had roughly 30-46% fewer injuries than teams that used a normal warm-up. It works best when it is done regularly.",
  schedule: "Do this for 15-20 minutes before training, at least 2 times a week, in place of your normal warm-up.",
  parts: [
    {
      title: "Part 1: Running and activation",
      exercises: [
        "Easy jogging, 2-3 minutes",
        "Leg swings forwards and sideways, 10 each leg",
        "Walking lunges with a hip twist, 8 each side",
        "High knees and heel flicks, 2 x 15m"
      ]
    },
    {
      title: "Part 2: Strength, balance and jumping",
      exercises: [
        "Slow hamstring bridges, 10 reps",
        "Single-leg balance, 30 seconds each leg",
        "Squats with your knees over your toes, 10 reps",
        "Small jumps, landing softly with bent knees, 8 reps"
      ]
    },
    {
      title: "Part 3: Fast running and direction changes",
      exercises: [
        "Run 30m at about 70% effort, 3 times",
        "Run, plant one foot and change direction, 3 times each side",
        "3 gradual sprints, building up from 50% to 80% effort"
      ]
    }
  ],
  prevention: [
    "Do the warm-up every session. Consistency matters more than perfection.",
    "Stretch your legs after training while your muscles are warm.",
    "Learn the exercises with your coach first and keep your technique slow and controlled.",
    "If something hurts sharply, stop, rest and tell your coach. Do not play through pain."
  ],
  source: "Patel & Shah (2025), Cureus 17(12): e100463. Systematic review of FIFA 11+ trials."
};

/* ---------- 6b. EXERCISE SOURCE ---------- */
const EXERCISE_SOURCE = "Bujnovsky et al. (2019), Sports 7(2): 46, and Causevic et al. (2025), Sensors 25(18): 5825. Both studies found that physical demands differ by playing position.";

/* ---------- 8. FITNESS CHECK (sets the starting level) ---------- */
// Male cut-offs are rough estimates for footballers aged 12-20, not from a source yet.
// Check them with your expert before presenting the project.
// Female cut-offs are the male ones scaled by the girl to boy speed ratio at each age
// in Tonnessen et al. (2015): 60 m ratio for the sprint, 800 m ratio for the mile.
// The study has no burpee data, so burpees also use the 800 m ratio as an estimate.
// Mile times are in seconds (450 = 7:30). Sprint times are in seconds. Burpees are reps in 60 seconds.
// "advanced" is the score a player needs for 2 points, "intermediate" for 1 point.
const FITNESS_NORMS = {
  male: {
    "12-14": {
      mileSec: { advanced: 450, intermediate: 570 },
      sprintSec: { advanced: 15.0, intermediate: 17.0 },
      burpees: { advanced: 20, intermediate: 12 }
    },
    "15-17": {
      mileSec: { advanced: 420, intermediate: 525 },
      sprintSec: { advanced: 13.8, intermediate: 15.5 },
      burpees: { advanced: 25, intermediate: 15 }
    },
    "18-20": {
      mileSec: { advanced: 390, intermediate: 495 },
      sprintSec: { advanced: 13.0, intermediate: 14.8 },
      burpees: { advanced: 30, intermediate: 18 }
    }
  },
  female: {
    "12-14": {
      mileSec: { advanced: 480, intermediate: 605 },
      sprintSec: { advanced: 15.6, intermediate: 17.7 },
      burpees: { advanced: 19, intermediate: 11 }
    },
    "15-17": {
      mileSec: { advanced: 475, intermediate: 595 },
      sprintSec: { advanced: 15.0, intermediate: 16.8 },
      burpees: { advanced: 22, intermediate: 13 }
    },
    "18-20": {
      mileSec: { advanced: 455, intermediate: 575 },
      sprintSec: { advanced: 14.3, intermediate: 16.3 },
      burpees: { advanced: 26, intermediate: 15 }
    }
  }
};

const FITNESS_SOURCE = {
  male: "rough estimates for footballers aged 12 to 20, not from a published source.",
  female: "estimates made by scaling our male benchmarks with the sex differences in Tonnessen et al. (2015), PLOS ONE 10(6): e0129014. That study measured 60 m and 800 m in top Norwegian athletes. The burpee figures are our own estimate from the 800 m difference."
};

const LEVEL_LABELS = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

const LEVEL_NOTES = {
  beginner: "Your fitness check suggests you are starting out. Focus on technique, take full rests, and stop an exercise if you feel unwell.",
  intermediate: "Your fitness check suggests you are building a solid base. Follow the plan as written and move up the weeks steadily.",
  advanced: "Your fitness check suggests a strong base. Keep your technique sharp, and take the lighter Week 4 seriously so you do not overload."
};

const LEVEL_STRENGTH_NOTE = {
  beginner: "Start at the lower end of the sets and focus on form.",
  intermediate: "",
  advanced: "Aim for the upper end of the sets once your technique is solid."
};

/* ---------- 7. POSITION DATA (only what differs between positions) ---------- */
const POSITION_DATA = {

  "full-back": {
    label: "Full-back",
    hydrationNote: "Full-backs cover a lot of ground up and down the touchline, so drink at every break in play, such as throw-ins and goal kicks.",
    dietFocus: "Lots of running means you need plenty of carbohydrate for energy.",
    injuryRisks: [
      "Hamstring strains from repeated sprinting",
      "Ankle sprains when tackling and changing direction",
      "Groin pain from sudden changes of direction and stretching for the ball"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "Explosive runs up and down the touchline",
        exercises: [
          { name: "Acceleration sprints", detail: "6 sprints of 20m from a standing start. Walk back and rest 60 seconds between each." },
          { name: "Flying sprints", detail: "4 sprints of 30m, building to top speed. Rest 90 seconds between each." },
          { name: "Backpedal and sprint", detail: "5 rounds: 15m backwards, turn, then 15m sprint forwards. Rest 60 seconds between rounds." },
          { name: "Overlap runs", detail: "6 runs: jog 10m, then sprint 30m along the touchline. Rest 60 seconds between runs." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Repeated hard running for the whole match",
        exercises: [
          { name: "Interval runs", detail: "6 intervals of 1 minute hard running, then 1 minute walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "5 sets of 20m out and back, 4 times without stopping. Rest 60 seconds between sets." },
          { name: "Easy base jog", detail: "1 session of 15-20 minutes at a comfortable pace. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "Strong legs and core for tackling and changing direction",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Walking lunges", detail: "Step forward and keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
          { name: "Single-leg calf raises", detail: "Hold a wall for balance. Lift slowly. Rest 60 seconds between sets." },
          { name: "Plank", detail: "Hold a straight line from head to heels for 30 seconds. Rest 30 to 60 seconds between holds." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Quick direction changes and 1v1 defending",
        exercises: [
          { name: "Side-shuffle cones", detail: "4 rounds through 5 cones, 2m apart, shuffling and facing forward. Rest 60 seconds between rounds." },
          { name: "Zig-zag runs", detail: "4 rounds through 6 cones as fast as you can. Rest 60 seconds between rounds." },
          { name: "Jockeying drill", detail: "4 rounds of 30 seconds backing up on your toes while a partner dribbles at you. Rest 60 seconds between rounds." },
          { name: "Pressure, cover and balance", detail: "With two teammates, practise your shape for 10 minutes in total. Swap roles every 2 minutes." }
        ]
      }
    }
  },

  "centre-back": {
    label: "Centre-back",
    hydrationNote: "Centre-backs run less than other outfield players but make many short, hard efforts. Drink at every stoppage, especially before and after set pieces.",
    dietFocus: "Strength and power matter for you, so include some protein at every meal. Your food choices are in the list below.",
    injuryRisks: [
      "Ankle sprains when landing after heading the ball",
      "Hamstring strains when turning to chase a long ball",
      "Knee and shin knocks from physical contact"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "Short, sharp bursts and recovery runs",
        exercises: [
          { name: "Short sprints", detail: "8 sprints of 10m from a standing start. Walk back and rest 45 to 60 seconds between each." },
          { name: "Turn and chase", detail: "6 reps: jog forwards, turn on a signal and sprint 20m. Rest 60 seconds between reps." },
          { name: "Backpedal to sprint", detail: "5 reps: 10m backwards, turn, then a 20m sprint. Rest 60 seconds between reps." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Staying sharp for the whole match",
        exercises: [
          { name: "Interval runs", detail: "5 intervals of 1 minute steady-hard running, then 90 seconds walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "4 sets of 10m, 20m and 30m out and back. Rest 60 seconds between sets." },
          { name: "Easy base jog", detail: "1 session of 15 minutes at a comfortable pace. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "Winning headers and tackles",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Step-ups", detail: "Use a sturdy step or bench. Drive through your heel. Rest 60 to 90 seconds between sets." },
          { name: "Glute bridges", detail: "Squeeze at the top for 2 seconds. Rest 60 seconds between sets." },
          { name: "Plank and side plank", detail: "Hold 20-30 seconds each side. Rest 30 to 60 seconds between holds." },
          { name: "Soft-landing jumps", detail: "6 jumps per set. Jump up and land softly with bent knees. Rest 60 to 90 seconds between sets." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Turning quickly and staying balanced",
        exercises: [
          { name: "Side-shuffle and turn", detail: "6 reps: shuffle 5m, turn and sprint 10m. Rest 60 seconds between reps." },
          { name: "Cone footwork", detail: "4 rounds through 6 cones, then a 10m sprint. Rest 60 seconds between rounds." },
          { name: "Header practice", detail: "8 reps with a coach, timing a jump to meet a thrown ball. Rest 30 to 45 seconds between reps." },
          { name: "Pressure, cover and balance", detail: "With two teammates, practise your shape for 10 minutes in total. Swap roles every 2 minutes." }
        ]
      }
    }
  },

  "midfielder": {
    label: "Midfielder",
    hydrationNote: "Midfielders run more than almost anyone on the pitch, so start sessions well hydrated and sip at every break.",
    dietFocus: "You cover the most ground in a match, so carbohydrate is your main fuel. Do not skip meals before training.",
    injuryRisks: [
      "Hamstring strains from long periods of running",
      "Groin pain from lots of passing and turning",
      "Overuse pain in the shins or knees from heavy running loads"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "Quick bursts to get on the ball and support play",
        exercises: [
          { name: "Short bursts", detail: "8 bursts of 15m from a jog. Walk back and rest 45 to 60 seconds between each." },
          { name: "Pass and sprint", detail: "6 reps: pass to a partner, then sprint 20m to receive it back. Rest 60 seconds between reps." },
          { name: "Third-man run", detail: "5 reps: jog, then sprint 25m into space on a signal. Rest 60 seconds between reps." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Box-to-box running for the whole match",
        exercises: [
          { name: "Long intervals", detail: "5 intervals of 3 minutes steady-hard running, then 1 minute walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "5 sets of 20m out and back, 6 times without stopping. Rest 60 seconds between sets." },
          { name: "Steady run", detail: "1 run of 20 minutes at a pace where you can still talk. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "A strong base for running, turning and tackling",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Reverse lunges", detail: "Step back and keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
          { name: "Step-ups", detail: "Use a sturdy step or bench. Drive through your heel. Rest 60 to 90 seconds between sets." },
          { name: "Dead bug", detail: "8 reps each side. Move slowly and keep your back flat. Rest 45 to 60 seconds between sets." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Turning quickly and finding space",
        exercises: [
          { name: "Dribble and turn", detail: "6 reps: dribble 10m, turn, dribble back. Rest 60 seconds between reps." },
          { name: "Cone weave", detail: "4 rounds through 6 cones with the ball, then pass. Rest 60 seconds between rounds." },
          { name: "Check-and-go", detail: "6 reps: jog forwards, check back, then sprint away on a signal. Rest 60 seconds between reps." }
        ]
      }
    }
  },

  "goalkeeper": {
    label: "Goalkeeper",
    hydrationNote: "Goalkeepers run less than outfield players, but concentration drops quickly when you are short of fluid. Keep a bottle in your goal and drink at every stoppage.",
    dietFocus: "Your work comes in short, explosive bursts, so eat protein and carbohydrate regularly and keep your meals balanced.",
    injuryRisks: [
      "Finger and wrist injuries from catching and punching the ball",
      "Shoulder strain from diving and throwing",
      "Knee and ankle injuries from landing after dives and jumps"
    ],
    sessions: {
      speed: {
        title: "Speed and reactions",
        focus: "Fast first steps and quick reactions",
        exercises: [
          { name: "Short sprints", detail: "8 sprints of 5m from a ready stance. Walk back and rest 45 to 60 seconds between each." },
          { name: "Reaction catches", detail: "10 catches per round, 3 rounds. A partner throws a ball off a wall for you to catch. Rest 60 seconds between rounds." },
          { name: "Sprint to claim", detail: "6 sprints of 10m to claim a cross from your line. Rest 60 seconds between sprints." },
          { name: "Jump and catch", detail: "8 jumps to catch a thrown ball at full stretch. Rest 45 seconds between jumps." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Staying alert and sharp for the whole match",
        exercises: [
          { name: "Easy base jog", detail: "1 session of 15 minutes at a comfortable pace. No rest needed." },
          { name: "Interval runs", detail: "4 intervals of 1 minute steady running, then 90 seconds walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "4 sets of 10m out and back for 30 seconds. Rest 60 seconds between sets." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "Strong legs, shoulders and core for diving and jumping",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Push-ups", detail: "Use your knees or a wall at first. Keep your body in a straight line. Rest 60 seconds between sets." },
          { name: "Plank", detail: "Hold a straight line from head to heels. Rest 30 to 60 seconds between holds." },
          { name: "Single-leg balance", detail: "3 holds of 30 seconds each leg. Close your eyes once it feels easy. Rest 30 seconds between holds." }
        ]
      },
      agility: {
        title: "Agility and handling",
        focus: "Moving across the goal and getting down to the ball",
        exercises: [
          { name: "Goal-width shuffles", detail: "6 rounds, shuffling side to side across the goal without crossing your feet. Rest 60 seconds between rounds." },
          { name: "Cone footwork", detail: "4 rounds through 6 cones, then set and catch a ball. Rest 60 seconds between rounds." },
          { name: "Diving practice", detail: "5 dives each side, only on soft grass or a mat, with a coach there. Rest 60 seconds between dives." }
        ]
      }
    }
  },

  "winger": {
    label: "Winger",
    hydrationNote: "Wingers sprint again and again, so sweat a lot. Drink at every break and finish your bottle before you start the next session.",
    dietFocus: "Repeated sprinting uses a lot of energy, so carbohydrate before training and a protein-and-carbohydrate meal after are both important.",
    injuryRisks: [
      "Hamstring strains from top-speed sprinting",
      "Ankle sprains when dribbling and being tackled",
      "Knee strain from sharp turns and cuts"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "Top speed and repeated sprints down the wing",
        exercises: [
          { name: "Acceleration sprints", detail: "6 sprints of 20m from a standing start. Walk back and rest 60 seconds between each." },
          { name: "Flying sprints", detail: "5 sprints of 30m, building to top speed. Rest 90 seconds between each." },
          { name: "Sprint with the ball", detail: "6 reps: push the ball 10m ahead and sprint after it. Rest 60 seconds between reps." },
          { name: "Repeat sprints", detail: "6 sprints of 20m with 30 seconds rest between each. Then rest 2 minutes and repeat the set once." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Keeping your sprint speed late in the match",
        exercises: [
          { name: "Interval runs", detail: "6 intervals of 1 minute hard running, then 1 minute walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "5 sets of 20m out and back, 4 times without stopping. Rest 60 seconds between sets." },
          { name: "Easy base jog", detail: "1 session of 15-20 minutes at a comfortable pace. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "Strong legs for sprinting and turning",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Reverse lunges", detail: "Step back and keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
          { name: "Single-leg calf raises", detail: "Hold a wall for balance. Lift slowly. Rest 60 seconds between sets." },
          { name: "Glute bridges", detail: "Squeeze at the top for 2 seconds. Rest 60 seconds between sets." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Beating a defender with quick changes of direction",
        exercises: [
          { name: "Dribble and cut", detail: "6 reps each side: dribble at a cone, cut sharply past it and sprint 10m. Rest 60 seconds between reps." },
          { name: "Zig-zag runs", detail: "4 rounds through 6 cones as fast as you can. Rest 60 seconds between rounds." },
          { name: "1v1 practice", detail: "6 rounds of 10 seconds against a partner defender, then swap. Rest 60 seconds between rounds." }
        ]
      }
    }
  },

  "striker": {
    label: "Striker",
    hydrationNote: "Strikers sprint in short bursts and then wait for the ball, so it is easy to forget to drink. Sip at every break in play.",
    dietFocus: "Your explosive finishing needs good energy, so eat carbohydrate before training and include protein after matches to help your muscles recover.",
    injuryRisks: [
      "Hamstring strains from sudden sprints",
      "Ankle sprains when shooting and being challenged",
      "Knee and groin strain from twisting to shoot"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "A sharp first step to get away from defenders",
        exercises: [
          { name: "Short sprints", detail: "8 sprints of 10m from a standing start. Walk back and rest 45 to 60 seconds between each." },
          { name: "Run in behind", detail: "6 reps: jog, then sprint 25m onto a pass from a partner. Rest 60 seconds between reps." },
          { name: "Sprint and shoot", detail: "6 reps: sprint 15m onto a rolled ball and shoot. Rest 60 seconds between reps." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Pressing and making repeated runs",
        exercises: [
          { name: "Interval runs", detail: "5 intervals of 1 minute hard running, then 90 seconds walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "4 sets of 20m out and back, 4 times without stopping. Rest 60 seconds between sets." },
          { name: "Easy base jog", detail: "1 session of 15 minutes at a comfortable pace. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "Power to hold off defenders and shoot",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Step-ups", detail: "Use a sturdy step or bench. Drive through your heel. Rest 60 to 90 seconds between sets." },
          { name: "Glute bridges", detail: "Squeeze at the top for 2 seconds. Rest 60 seconds between sets." },
          { name: "Plank and side plank", detail: "Hold 20-30 seconds each side. Rest 30 to 60 seconds between holds." },
          { name: "Soft-landing jumps", detail: "6 jumps per set. Jump up and land softly with bent knees. Rest 60 to 90 seconds between sets." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Turning quickly and finishing",
        exercises: [
          { name: "Check and turn", detail: "6 reps: jog forwards, check back, turn and sprint 10m. Rest 60 seconds between reps." },
          { name: "Cone footwork and shot", detail: "6 rounds through 5 cones, then shoot. Rest 60 seconds between rounds." },
          { name: "Hold-up turn", detail: "8 reps with a partner pressing lightly: receive the ball, turn and pass. Rest 30 to 45 seconds between reps." }
        ]
      }
    }
  },

  "not-sure": {
    label: "All-rounder",
    hydrationNote: "Since you play in different areas, drink at every break and keep a bottle close during sessions.",
    dietFocus: "A balanced mix of carbohydrate, protein and fruit and vegetables works well while you are working out which position suits you.",
    injuryRisks: [
      "Hamstring strains from sprinting",
      "Ankle sprains from tackling and changing direction",
      "Overuse pain in the shins or knees if you increase training too quickly"
    ],
    sessions: {
      speed: {
        title: "Speed",
        focus: "A quick first step and good top speed",
        exercises: [
          { name: "Acceleration sprints", detail: "6 sprints of 20m from a standing start. Walk back and rest 60 seconds between each." },
          { name: "Flying sprints", detail: "4 sprints of 30m, building to top speed. Rest 90 seconds between each." },
          { name: "Sprint with the ball", detail: "5 reps: push the ball 10m ahead and sprint after it. Rest 60 seconds between reps." }
        ]
      },
      endurance: {
        title: "Endurance",
        focus: "Staying strong for the whole match",
        exercises: [
          { name: "Interval runs", detail: "5 intervals of 1 minute hard running, then 90 seconds walking. The walk is your rest." },
          { name: "Shuttle runs", detail: "4 sets of 20m out and back, 4 times without stopping. Rest 60 seconds between sets." },
          { name: "Steady run", detail: "1 run of 15-20 minutes at a pace where you can still talk. No rest needed." }
        ]
      },
      strength: {
        title: "Strength",
        focus: "A strong base for every position",
        exercises: [
          { name: "Squats", detail: "Feet shoulder-width apart. Keep your chest up. Rest 60 to 90 seconds between sets." },
          { name: "Walking lunges", detail: "Step forward and keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
          { name: "Glute bridges", detail: "Squeeze at the top for 2 seconds. Rest 60 seconds between sets." },
          { name: "Plank", detail: "Hold a straight line from head to heels for 30 seconds. Rest 30 to 60 seconds between holds." }
        ]
      },
      agility: {
        title: "Agility",
        focus: "Quick feet and changes of direction",
        exercises: [
          { name: "Side-shuffle cones", detail: "4 rounds through 5 cones, 2m apart, shuffling and facing forward. Rest 60 seconds between rounds." },
          { name: "Zig-zag runs", detail: "4 rounds through 6 cones as fast as you can. Rest 60 seconds between rounds." },
          { name: "Dribble and turn", detail: "6 reps: dribble 10m, turn, dribble back. Rest 60 seconds between reps." }
        ]
      }
    }
  }

};

/* ---------- 10. EXERCISE VIDEOS (keys must match the exercise names exactly) ---------- */
const VIDEOS = {
  "Squats": "https://www.youtube.com/watch?v=otzWCWpuW-A",
  "Walking lunges": "https://www.youtube.com/watch?v=2MbSPOB24XQ",
  "Single-leg calf raises": "https://www.youtube.com/watch?v=QZj4RDj119E",
  "Plank": "https://www.youtube.com/watch?v=62SXSsM8A2o",
  "Glute bridges": "https://www.youtube.com/watch?v=u30lAKHl43Y",
  "Step-ups": "https://www.youtube.com/watch?v=d4p6Jy6KUO4",
  "Reverse lunges": "https://www.youtube.com/watch?v=-HjB2x75haE",
  "Push-ups": "https://www.youtube.com/watch?v=z8nUnCdZXQI",
  "Dead bug": "https://www.youtube.com/watch?v=-gRN_JyVTLY",
  "Acceleration sprints": "https://www.youtube.com/watch?v=IxuOOXqV4nM",
  "Shuttle runs": "https://www.youtube.com/watch?v=Y6rRp7oPQzI",
  "Soft-landing jumps": "https://www.youtube.com/watch?v=R7sS0PfPfHk",
  "Zig-zag runs": "https://www.youtube.com/watch?v=RL9-piaL_2k",
  "Diving practice": "https://www.youtube.com/watch?v=8JcN2PXnDqM",
  "Flying sprints": "https://www.youtube.com/watch?v=F7BlhM7k5o0",
  "Interval runs": "https://www.youtube.com/watch?v=Fwlw8Iz2bsk",
  "Plank and side plank": "https://www.youtube.com/watch?v=0M-erHBl48U",
  "Dribble and turn": "https://www.youtube.com/watch?v=Tq5GwJG4bts",
  "Cone weave": "https://www.youtube.com/watch?v=vnngDOCy9C8",
  "Cone footwork": "https://www.youtube.com/watch?v=vnngDOCy9C8",
  "Jockeying drill": "https://www.youtube.com/watch?v=b12r1lFvfTY",
  "Goal-width shuffles": "https://www.youtube.com/watch?v=KdY7BFZeoCQ",
  "Single-leg balance": "https://www.youtube.com/watch?v=YEUmQOTpXkw",
  "Mobility moves": "https://www.youtube.com/watch?v=QH0SRdCGXHU",
  "Header practice": "https://www.youtube.com/watch?v=s0pMp2EzUe8",
  "Reaction catches": "https://www.youtube.com/watch?v=oLW0BfWbxRw",
  "Backpedal and sprint": "https://www.youtube.com/watch?v=_yJ0IxWdBeE"

};

// Coaching cues written for this app. Check them with the coaching expert before release.
const COACHING = {
  "Easy walk or light jog": "Keep it easy enough to talk in full sentences.",
  "Leg stretches": "Breathe slowly and ease into each stretch. Never bounce.",
  "Mobility moves": "Move through a comfortable range. Don't force it.",
  "Acceleration sprints": "Lean slightly forward and drive your arms hard.",
  "Flying sprints": "Build up over the first 20m, then hold your top speed.",
  "Backpedal and sprint": "Stay low and on the balls of your feet when you turn.",
  "Overlap runs": "Keep your head up and time your run to the pass.",
  "Interval runs": "Work hard on the effort phase and recover fully between.",
  "Shuttle runs": "Touch each line and turn sharply, staying balanced.",
  "Easy base jog": "Stay relaxed and keep your breathing easy.",
  "Squats": "Push your knees out over your toes and keep your heels down.",
  "Walking lunges": "Keep your torso tall and your back knee close to the floor.",
  "Single-leg calf raises": "Rise up tall, then lower slowly to get the full stretch.",
  "Plank": "Squeeze your glutes and keep your hips level with your shoulders.",
  "Side-shuffle cones": "Stay low and push off the outside foot. Don't cross your feet.",
  "Zig-zag runs": "Plant your outside foot and lean into each turn.",
  "Jockeying drill": "Keep your weight on your toes and your eyes on the ball.",
  "Pressure, cover and balance": "Talk to your team, and stay goal-side of the attacker.",
  "Short sprints": "Explode from the first step and keep your chest tall.",
  "Turn and chase": "Stay on the balls of your feet when you turn.",
  "Backpedal to sprint": "Stay low when backing up, then drive forward with your arms.",
  "Step-ups": "Push through your heel and keep your hips square.",
  "Glute bridges": "Push through your heels and squeeze at the top.",
  "Plank and side plank": "Keep your body in one straight line. Don't let your hips sag.",
  "Soft-landing jumps": "Land quietly on the balls of your feet with bent knees.",
  "Side-shuffle and turn": "Stay low and push off hard before you turn.",
  "Cone footwork": "Keep your feet quick and your knees bent.",
  "Header practice": "Time your jump to meet the ball at the top of your run.",
  "Short bursts": "Accelerate hard from the first step.",
  "Pass and sprint": "Pass firmly, then sprint at full speed straight away.",
  "Third-man run": "Look over your shoulder before you start the run.",
  "Long intervals": "Hold a steady hard pace you can sustain for the full minutes.",
  "Steady run": "Settle into a rhythm and keep your posture upright.",
  "Reverse lunges": "Step back far enough to keep your front knee over your ankle.",
  "Dead bug": "Keep your lower back pressed flat to the floor throughout.",
  "Dribble and turn": "Keep the ball close and use the inside of your foot to turn.",
  "Cone weave": "Keep the ball close and your head up.",
  "Check-and-go": "Sell the check with your body, then accelerate away.",
  "Reaction catches": "Watch the ball leave the wall, not your hands.",
  "Sprint to claim": "Attack the ball early and stay balanced in the air.",
  "Jump and catch": "Reach up fully and keep your eyes on the ball.",
  "Goal-width shuffles": "Keep your feet apart and your knees bent.",
  "Diving practice": "Land on your side with your arms wide. Never dive onto your head.",
  "Push-ups": "Keep your body in a straight line from head to heels.",
  "Single-leg balance": "Keep your knee soft and your hips level.",
  "Sprint with the ball": "Keep the ball just ahead of you so you can run at full speed.",
  "Repeat sprints": "Accelerate hard each time, even when you are tired.",
  "Dribble and cut": "Plant your outside foot hard and cut close to the cone.",
  "1v1 practice": "Stay on your toes, keep your weight low and watch the ball.",
  "Run in behind": "Time your run to the pass and stay onside.",
  "Sprint and shoot": "Strike through the middle of the ball with your laces.",
  "Cone footwork and shot": "Keep your feet quick, then strike with your laces.",
  "Check and turn": "Keep your body between the ball and the defender before you turn.",
  "Hold-up turn": "Shield the ball with your body and turn to face forward."
};