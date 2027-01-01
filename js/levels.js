/* =====================================================
   levels.js
   Level versions of each training session.
   Intermediate is the normal session in data.js.
   Beginner and advanced are written here.
   ===================================================== */

const LEVEL_SESSIONS = {

  "full-back": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 sprints of 15m from a standing start. Walk back and rest about 90 seconds between each." },
        { name: "Flying sprints", detail: "3 sprints of 20m, building up to a fast (not all-out) pace. Rest 2 minutes between each." },
        { name: "Backpedal and sprint", detail: "3 rounds: 10m backwards, turn, then 10m sprint forwards. Rest 60 seconds between rounds." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 sprints of 20m from a standing start. Walk back and rest 45 seconds between each." },
        { name: "Flying sprints", detail: "6 sprints of 30m, building to top speed. Rest 75 seconds between each." },
        { name: "Backpedal and sprint", detail: "6 rounds: 15m backwards, turn, then 15m sprint forwards. Rest 60 seconds between rounds." },
        { name: "Overlap runs", detail: "8 runs: jog 10m, then sprint 30m along the touchline. Rest 60 seconds between runs." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 intervals of 1 minute easy running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "10m out and back, 3 times without stopping. 3 sets. Rest 90 seconds between sets." },
        { name: "Easy base jog", detail: "1 session of 10-15 minutes at a comfortable pace. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 intervals of 1 minute hard running, then 45 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 5 times without stopping. 6 sets. Rest 45 seconds between sets." },
        { name: "Tempo run", detail: "1 run of 20 minutes at a pace where you can speak in short sentences. No rest needed." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up and knees in line with your toes. Rest 60 to 90 seconds between sets." },
        { name: "Walking lunges", detail: "6 steps each leg, short steps. Hold a wall if needed. Rest 60 seconds between sets." },
        { name: "Single-leg calf raises", detail: "8 each leg, holding a wall for balance. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 15 to 20 seconds. Rest 30 seconds between holds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "15 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Walking lunges", detail: "12 steps each leg, keeping the front knee over the ankle. Rest 60 to 90 seconds between sets." },
        { name: "Single-leg calf raises", detail: "15 each leg, lowering slowly on the way down. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 40 seconds, then 25 seconds each side for a side plank. Rest 30 to 60 seconds between holds." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle cones", detail: "4 cones, 2m apart. Shuffle through facing forward. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Jockeying drill", detail: "A partner dribbles slowly at you. Back up on your toes for 20 seconds. 3 rounds. Rest 60 seconds between rounds." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle cones", detail: "6 cones, 2m apart. Shuffle through facing forward, then turn. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Jockeying drill", detail: "A partner dribbles at you with changes of direction. Back up on your toes for 45 seconds. 5 rounds. Rest 45 seconds between rounds." }
      ] }
    }
  },

  "centre-back": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 sprints of 10m from a standing start. Walk back and rest 60 seconds between each." },
        { name: "Turn and chase", detail: "4 reps: jog forwards, turn on a signal and sprint 15m. Rest 60 seconds between reps." },
        { name: "Backpedal to sprint", detail: "3 reps: 8m backwards, turn, then 10m sprint. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "8 sprints of 10m from a standing start. Walk back and rest 30 seconds between each." },
        { name: "Turn and chase", detail: "8 reps: jog forwards, turn on a signal and sprint 20m. Rest 45 seconds between reps." },
        { name: "Backpedal to sprint", detail: "6 reps: 10m backwards, turn, then 20m sprint. Rest 45 seconds between reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 intervals of 1 minute steady running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "10m, then 20m out and back. 3 sets. Rest 90 seconds between sets." },
        { name: "Easy base jog", detail: "1 session of 10 minutes at a comfortable pace. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "6 intervals of 1 minute steady-hard running, then 60 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "10m, 20m and 30m out and back. 5 sets. Rest 45 seconds between sets." },
        { name: "Tempo run", detail: "1 run of 20 minutes at a pace where you can speak in short sentences. No rest needed." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top. Rest 60 seconds between sets." },
        { name: "Soft-landing jumps", detail: "4 small jumps, landing softly on both feet with bent knees. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 15 seconds. Rest 30 seconds between holds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel. Rest 60 seconds between sets." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top. Rest 60 seconds between sets." },
        { name: "Soft-landing jumps", detail: "8 jumps, landing softly with bent knees each time. Rest 60 to 90 seconds between sets." },
        { name: "Plank and side plank", detail: "Hold 30 seconds each side. Rest 30 to 60 seconds between holds." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle and turn", detail: "Shuffle 5m, turn and sprint 5m. 4 reps. Rest 60 seconds between reps." },
        { name: "Cone footwork", detail: "Quick feet through 4 cones, then a 5m sprint. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Header practice", detail: "With a coach, practise timing a jump to meet a gently thrown ball. 6 reps. Rest 30 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle and turn", detail: "Shuffle 5m, turn and sprint 10m. 8 reps. Rest 45 seconds between reps." },
        { name: "Cone footwork", detail: "Quick feet through 8 cones, then a 10m sprint. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Header practice", detail: "With a coach, practise timing a jump to meet a thrown ball. 10 reps. Rest 30 seconds between reps." }
      ] }
    }
  },

  "midfielder": {
    speed: {
      beginner: { exercises: [
        { name: "Short bursts", detail: "5 bursts of 10m from a jog. Walk back and rest 60 seconds between each." },
        { name: "Pass and sprint", detail: "4 reps: pass to a partner, then sprint 15m to receive it back. Rest 60 seconds between reps." },
        { name: "Third-man run", detail: "3 reps: jog, then sprint 15m into space on a signal. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Short bursts", detail: "10 bursts of 15m from a jog. Walk back and rest 30 seconds between each." },
        { name: "Pass and sprint", detail: "8 reps: pass to a partner, then sprint 20m to receive it back. Rest 45 seconds between reps." },
        { name: "Third-man run", detail: "6 reps: jog, then sprint 25m into space on a signal. Rest 45 seconds between reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Long intervals", detail: "3 intervals of 2 minutes steady-hard running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 4 times without stopping. 3 sets. Rest 90 seconds between sets." },
        { name: "Steady run", detail: "1 run of 15 minutes at a pace where you can still talk. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Long intervals", detail: "6 intervals of 3 minutes steady-hard running, then 1 minute walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 6 times without stopping. 6 sets. Rest 45 seconds between sets." },
        { name: "Steady run", detail: "1 run of 30 minutes at a pace where you can still talk. No rest needed." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Reverse lunges", detail: "6 each leg. Keep your front knee over your ankle. Rest 60 seconds between sets." },
        { name: "Step-ups", detail: "8 each leg, using a low, sturdy step. Rest 60 seconds between sets." },
        { name: "Dead bug", detail: "8 each side, moving slowly with your back flat. Rest 45 to 60 seconds between sets." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Reverse lunges", detail: "12 each leg. Keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel. Rest 60 to 90 seconds between sets." },
        { name: "Dead bug", detail: "12 each side, moving slowly with your back flat. Rest 45 to 60 seconds between sets." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Dribble and turn", detail: "Dribble 8m, turn, then dribble back. 4 reps. Rest 60 seconds between reps." },
        { name: "Cone weave", detail: "Weave through 4 cones with the ball at a steady pace. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Check-and-go", detail: "Jog forwards, check back, then jog away on a signal. 4 reps. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Dribble and turn", detail: "Dribble 10m, turn, then dribble back at speed. 10 reps. Rest 45 seconds between reps." },
        { name: "Cone weave", detail: "Weave through 8 cones with the ball, then pass. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Check-and-go", detail: "Jog forwards, check back, then sprint away on a signal. 10 reps. Rest 45 seconds between reps." }
      ] }
    }
  },

  "goalkeeper": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 sprints of 5m from a ready stance. Walk back and rest 60 seconds between each." },
        { name: "Reaction catches", detail: "6 catches per round, 2 rounds. A partner throws a ball off a wall for you to catch. Rest 60 seconds between rounds." },
        { name: "Jump and catch", detail: "4 jumps to catch a gently thrown ball. Rest 45 seconds between jumps." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "8 sprints of 5m from a ready stance. Walk back and rest 30 seconds between each." },
        { name: "Reaction catches", detail: "10 catches per round, 4 rounds. A partner throws a ball off a wall for you to catch. Rest 45 seconds between rounds." },
        { name: "Sprint to claim", detail: "8 sprints of 10m to claim a cross from your line. Rest 45 seconds between sprints." },
        { name: "Jump and catch", detail: "8 jumps to catch a thrown ball at full stretch. Rest 45 seconds between jumps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Easy base jog", detail: "1 session of 10 minutes at a comfortable pace. No rest needed." },
        { name: "Interval runs", detail: "3 intervals of 45 seconds steady running, then 90 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "10m out and back for 20 seconds, 3 sets. Rest 90 seconds between sets." }
      ] },
      advanced: { exercises: [
        { name: "Easy base jog", detail: "1 session of 20 minutes at a comfortable pace. No rest needed." },
        { name: "Interval runs", detail: "6 intervals of 1 minute steady running, then 60 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "10m out and back for 40 seconds, 6 sets. Rest 45 seconds between sets." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Knee push-ups", detail: "6 reps, keeping your body in a straight line. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 15 seconds. Rest 30 seconds between holds." },
        { name: "Single-leg balance", detail: "20 seconds each leg. Rest 20 seconds between legs." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Push-ups", detail: "10 reps, with your chest close to the floor. Use knee push-ups if your form slips. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 40 seconds. Rest 30 to 60 seconds between holds." },
        { name: "Single-leg balance", detail: "30 seconds each leg. Close your eyes once it feels steady. Rest 30 seconds between legs." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Goal-width shuffles", detail: "Shuffle side to side across the goal without crossing your feet. 4 rounds. Rest 60 seconds between rounds." },
        { name: "Cone footwork", detail: "Quick feet through 4 cones, then set and catch a ball. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Diving practice", detail: "Only on soft grass or a mat, with a coach there. 3 dives each side. Rest 60 seconds between dives." }
      ] },
      advanced: { exercises: [
        { name: "Goal-width shuffles", detail: "Shuffle side to side across the goal without crossing your feet. 6 rounds. Rest 45 seconds between rounds." },
        { name: "Cone footwork", detail: "Quick feet through 8 cones, then set and catch a ball. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Diving practice", detail: "Only on soft grass or a mat, with a coach there. 5 dives each side. Rest 60 seconds between dives." }
      ] }
    }
  },

  "winger": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 sprints of 15m from a standing start. Walk back and rest about 90 seconds between each." },
        { name: "Flying sprints", detail: "3 sprints of 20m, building to a fast pace. Rest 2 minutes between each." },
        { name: "Sprint with the ball", detail: "4 reps: push the ball 8m ahead and jog after it. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 sprints of 20m from a standing start. Walk back and rest 45 seconds between each." },
        { name: "Flying sprints", detail: "6 sprints of 30m, building to top speed. Rest 75 seconds between each." },
        { name: "Sprint with the ball", detail: "8 reps: push the ball 10m ahead and sprint after it. Rest 45 seconds between reps." },
        { name: "Repeat sprints", detail: "6 sprints of 20m with 25 seconds rest between each. Then rest 2 minutes and repeat the set once." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 intervals of 1 minute hard running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 3 times without stopping. 3 sets. Rest 90 seconds between sets." },
        { name: "Easy base jog", detail: "1 session of 12 minutes at a comfortable pace. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 intervals of 1 minute hard running, then 45 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 6 times without stopping. 6 sets. Rest 45 seconds between sets." },
        { name: "Tempo run", detail: "1 run of 20 minutes at a pace where you can speak in short sentences. No rest needed." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Reverse lunges", detail: "6 each leg. Keep your front knee over your ankle. Rest 60 seconds between sets." },
        { name: "Single-leg calf raises", detail: "8 each leg, holding a wall for balance. Rest 60 seconds between sets." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top. Rest 60 seconds between sets." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Reverse lunges", detail: "12 each leg. Keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
        { name: "Single-leg calf raises", detail: "15 each leg, lowering slowly on the way down. Rest 60 seconds between sets." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top. Rest 60 seconds between sets." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Dribble and cut", detail: "Dribble at a cone, cut past it and jog 5m. 3 each side. Rest 60 seconds between sides." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds. Rest 60 seconds between rounds." },
        { name: "1v1 practice", detail: "Take on a partner defender slowly for 6 seconds, then swap. 3 rounds. Rest 60 seconds between rounds." }
      ] },
      advanced: { exercises: [
        { name: "Dribble and cut", detail: "Dribble at a cone, cut sharply past it and sprint 10m. 8 each side. Rest 45 seconds between reps." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds. Rest 45 seconds between rounds." },
        { name: "1v1 practice", detail: "Take on a partner defender at pace for 10 seconds, then swap. 6 rounds. Rest 45 seconds between rounds." }
      ] }
    }
  },

  "striker": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 sprints of 10m from a standing start. Walk back and rest 60 seconds between each." },
        { name: "Run in behind", detail: "4 reps: jog, then sprint 15m onto a pass from a partner. Rest 60 seconds between reps." },
        { name: "Sprint and shoot", detail: "4 reps: sprint 10m onto a rolled ball and shoot gently. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "10 sprints of 10m from a standing start. Walk back and rest 30 seconds between each." },
        { name: "Run in behind", detail: "8 reps: jog, then sprint 25m onto a pass from a partner. Rest 45 seconds between reps." },
        { name: "Sprint and shoot", detail: "8 reps: sprint 15m onto a rolled ball and shoot at pace. Rest 45 seconds between reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 intervals of 1 minute steady running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 3 times without stopping. 3 sets. Rest 90 seconds between sets." },
        { name: "Easy base jog", detail: "1 session of 12 minutes at a comfortable pace. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 intervals of 1 minute hard running, then 45 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 6 times without stopping. 6 sets. Rest 45 seconds between sets." },
        { name: "Pressing runs", detail: "10 sprints of 15 seconds, chasing a partner, with 30 seconds rest between each." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Step-ups", detail: "8 each leg, using a low, sturdy step. Rest 60 seconds between sets." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 15 seconds. Rest 30 seconds between holds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel. Rest 60 to 90 seconds between sets." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top. Rest 60 seconds between sets." },
        { name: "Plank and side plank", detail: "Hold 30 seconds each side. Rest 30 to 60 seconds between holds." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Check and turn", detail: "Jog forwards, check back, turn and jog 5m. 4 reps. Rest 60 seconds between reps." },
        { name: "Cone footwork and shot", detail: "Quick feet through 4 cones, then shoot gently. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Hold-up turn", detail: "With a partner pressing gently, receive the ball, turn and pass. 4 reps. Rest 30 to 45 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Check and turn", detail: "Jog forwards, check back, turn and sprint 10m. 8 reps. Rest 45 seconds between reps." },
        { name: "Cone footwork and shot", detail: "Quick feet through 8 cones, then shoot at pace. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Hold-up turn", detail: "With a partner pressing, receive the ball, turn and pass. 10 reps. Rest 30 seconds between reps." }
      ] }
    }
  },

  "not-sure": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 sprints of 15m from a standing start. Walk back and rest about 90 seconds between each." },
        { name: "Flying sprints", detail: "3 sprints of 20m, building to a fast pace. Rest 2 minutes between each." },
        { name: "Sprint with the ball", detail: "4 reps: push the ball 8m ahead and jog after it. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 sprints of 20m from a standing start. Walk back and rest 45 seconds between each." },
        { name: "Flying sprints", detail: "6 sprints of 30m, building to top speed. Rest 75 seconds between each." },
        { name: "Sprint with the ball", detail: "8 reps: push the ball 10m ahead and sprint after it. Rest 45 seconds between reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 intervals of 1 minute steady running, then 2 minutes walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 3 times without stopping. 3 sets. Rest 90 seconds between sets." },
        { name: "Steady run", detail: "1 run of 12 minutes at a pace where you can still talk. No rest needed." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 intervals of 1 minute hard running, then 45 seconds walking. The walk is your rest." },
        { name: "Shuttle runs", detail: "20m out and back, 6 times without stopping. 6 sets. Rest 45 seconds between sets." },
        { name: "Steady run", detail: "1 run of 25 minutes at a pace where you can still talk. No rest needed." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up. Rest 60 to 90 seconds between sets." },
        { name: "Walking lunges", detail: "6 steps each leg. Keep your front knee over your ankle. Rest 60 seconds between sets." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 15 seconds. Rest 30 seconds between holds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom. Rest 60 to 90 seconds between sets." },
        { name: "Walking lunges", detail: "12 steps each leg. Keep your front knee over your ankle. Rest 60 to 90 seconds between sets." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top. Rest 60 seconds between sets." },
        { name: "Plank", detail: "Hold for 40 seconds. Rest 30 to 60 seconds between holds." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle cones", detail: "4 cones, 2m apart. Shuffle through facing forward. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds. Rest 60 seconds between rounds." },
        { name: "Dribble and turn", detail: "Dribble 8m, turn, then dribble back. 4 reps. Rest 60 seconds between reps." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle cones", detail: "6 cones, 2m apart. Shuffle through facing forward, then turn. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds. Rest 45 seconds between rounds." },
        { name: "Dribble and turn", detail: "Dribble 10m, turn, then dribble back at speed. 10 reps. Rest 45 seconds between reps." }
      ] }
    }
  }

};