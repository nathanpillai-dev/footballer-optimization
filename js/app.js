/* =====================================================
   app.js
   Connects the page to the engine: reads the forms,
   shows the results, saves the player's settings on
   their device, builds a shareable link (without weight
   or height), handles sharing, copying and printing,
   and counts up the key numbers on the welcome, diet
   and hydration screens.
   ===================================================== */

function byId(id) {
  return document.getElementById(id);
}

const welcomeView = byId("view-welcome");
const formView = byId("view-form");
const testView = byId("view-test");
const resultsView = byId("view-results");
const form = byId("player-form");
const formError = byId("form-error");
const testForm = byId("test-form");
const testError = byId("test-error");
const summaryBox = byId("player-summary");
const startBtn = byId("start-btn");
const backBtn = byId("back-btn");
const testBackBtn = byId("test-back-btn");
const editBtn = byId("edit-btn");
const resumeBtn = byId("resume-btn");
const shareBtn = byId("share-btn");
const copyBtn = byId("copy-btn");
const printBtn = byId("print-btn");
const shareStatus = byId("share-status");
const whatsappLink = byId("whatsapp-link");
const linkNote = byId("link-note");

const tabButtons = document.querySelectorAll("#view-results .tab");
const tabPanels = document.querySelectorAll("#view-results .tab-panel");

const exercisePanel = byId("tab-exercise");
const dietPanel = byId("tab-diet");
const hydrationPanel = byId("tab-hydration");
const injuryPanel = byId("tab-injury");

// Settings kept on this device (includes weight, height and gender, never shared)
const STORAGE_KEY = "footballer-optimization-state";

// The only values that go into a shareable link. No weight, height, gender or test results.
const LINK_KEYS = ["age", "days", "position", "climate", "food", "level"];
const FORM_KEYS = ["gender", "age", "weight", "height", "days", "position", "climate", "food"];

const CLIMATE_ORDER = ["cool", "warm", "hot"];
const CLIMATE_LABELS = { cool: "Cool", warm: "Warm", hot: "Hot and humid" };
const FOOD_ORDER = ["everything", "no-fish", "eggs", "vegetarian"];
const FOOD_LABELS = {
  everything: "Meat, fish and eggs",
  "no-fish": "Meat and eggs, no fish",
  eggs: "Vegetarian with eggs",
  vegetarian: "Vegetarian"
};

let currentPlan = null;
let currentState = null;
let currentShare = null;

// Numbers waiting to count up, keyed by tab name. Each one counts up when its tab is opened.
const pendingCounts = { diet: null, hydration: null };

/* ---------- HELPERS ---------- */
// Creates an element with optional class and text.
// Uses textContent (not innerHTML), which is safer.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function addHeading(parent, text) {
  parent.appendChild(el("h3", "section-heading", text));
}

function addList(parent, items) {
  const list = el("ul", "plain-list");
  items.forEach(function (text) {
    list.appendChild(el("li", null, text));
  });
  parent.appendChild(list);
}

function addSource(parent, text) {
  parent.appendChild(el("p", "source-line", "Based on: " + text));
}

function daysText(count) {
  return count + (count === 1 ? " day" : " days");
}

// Moves to the next item in a list, wrapping back to the start
function nextInList(list, current) {
  const i = list.indexOf(current);
  return list[(i + 1) % list.length];
}

// Scrolls to the summary at the top of the results. Does nothing while results are hidden.
function scrollToSummary() {
  if (!summaryBox || resultsView.classList.contains("hidden")) return;
  summaryBox.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Counts a number up from 0 to its target.
// duration: time in ms. linear: even steps, otherwise it slows near the end.
// People who prefer less motion see the final number straight away.
function countUp(node, target, duration = 1800, linear = false) {
  const prefersLessMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersLessMotion || !window.requestAnimationFrame) {
    node.textContent = String(target);
    return;
  }

  const startTime = performance.now();
  node.textContent = "0";

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const shaped = linear ? progress : 1 - Math.pow(1 - progress, 3);
    node.textContent = String(Math.round(target * shaped));
    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

// Counts up now if the tab is already open. Otherwise waits until the tab is opened.
function countUpWhenVisible(tabName, node, target, panel) {
  if (!panel.classList.contains("hidden")) {
    countUp(node, target);
  } else {
    pendingCounts[tabName] = { node: node, target: target };
  }
}

/* ---------- SCREENS AND TABS ---------- */
// Shows one main screen. Pass "none" to hide them all (used when Learn opens).
function showScreen(name) {
  welcomeView.classList.toggle("hidden", name !== "welcome");
  formView.classList.toggle("hidden", name !== "form");
  testView.classList.toggle("hidden", name !== "test");
  resultsView.classList.toggle("hidden", name !== "results");
}

// Shows one tab and hides the others
function showTab(name) {
  tabButtons.forEach(function (btn) {
    const isActive = btn.dataset.tab === name;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  tabPanels.forEach(function (panel) {
    const isMatch = panel.id === "tab-" + name;
    panel.classList.toggle("hidden", !isMatch);
  });

  // A number waiting for this tab counts up the first time the tab is opened
  if (pendingCounts[name]) {
    countUp(pendingCounts[name].node, pendingCounts[name].target);
    pendingCounts[name] = null;
  }

  scrollToSummary();
}

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    showTab(btn.dataset.tab);
  });
});

/* ---------- RENDER: EXERCISE TAB (four weeks) ---------- */
function renderExercisePlan(plan) {
  currentPlan = plan;
  showWeek(0);
}

// Draws one week of the plan, with buttons to jump between weeks.
// When a week tab is pressed, the page scrolls to the start of that week.
function showWeek(weekIndex, fromTab) {
  const plan = currentPlan;
  const week = plan.weeks[weekIndex];

  exercisePanel.textContent = "";

  addHeading(exercisePanel, "Your level: " + plan.levelLabel);
  exercisePanel.appendChild(el("p", "plan-intro", plan.levelNote));

  if (plan.ratings) {
    const ratingList = el("ul", "plain-list");
    plan.ratings.forEach(function (r) {
      ratingList.appendChild(el("li", null, r.test + ": " + r.result + " (" + r.rating + ")"));
    });
    exercisePanel.appendChild(ratingList);
    if (has(FITNESS_SOURCE, currentState.gender)) {
      addSource(exercisePanel, FITNESS_SOURCE[currentState.gender]);
    }
  }

  const weekTabs = el("div", "week-tabs");
  plan.weeks.forEach(function (w, i) {
    const btn = el("button", "week-tab", "Week " + w.week);
    btn.type = "button";
    btn.classList.toggle("active", i === weekIndex);
    btn.addEventListener("click", function () {
      showWeek(i, true);
    });
    weekTabs.appendChild(btn);
  });
  exercisePanel.appendChild(weekTabs);

  const weekHeading = el("h3", "section-heading", "Week " + week.week + ": " + week.name);
  exercisePanel.appendChild(weekHeading);
  exercisePanel.appendChild(el("p", "plan-intro", week.note));

  let intro = "This week has " + daysText(plan.daysPerWeek) + ". Rest on the other days.";
  if (plan.daysPerWeek === 7) {
    intro = "This week covers all 7 days. The recovery days are light, so do not skip them.";
  }
  exercisePanel.appendChild(el("p", "plan-intro", intro));

  week.days.forEach(function (day) {
    const block = el("div", "day-block");
    block.appendChild(el("h3", "day-title", day.day + ": " + day.title));
    block.appendChild(el("p", "day-focus", day.focus));

    if (day.sets) {
      block.appendChild(el("p", "day-sets", day.sets + ". " + day.ageNote));
    }

    const list = el("ul", "exercise-list");
    day.exercises.forEach(function (ex) {
      const item = el("li");
      const name = el("strong", null, ex.name);

      if (has(VIDEOS, ex.name)) {
        name.textContent = "";
        const link = el("a", null, ex.name);
        link.href = VIDEOS[ex.name];
        link.target = "_blank";
        link.rel = "noopener";
        name.appendChild(link);
      }

      item.appendChild(name);
      item.appendChild(document.createTextNode(" - " + ex.detail));
      if (has(COACHING, ex.name)) {
        item.appendChild(el("span", "cue", " Coaching cue: " + COACHING[ex.name]));
      }
      list.appendChild(item);
    });
    block.appendChild(list);

    exercisePanel.appendChild(block);
  });

  addSource(exercisePanel, plan.source);

  // Only when a week tab was pressed. Opening the plan is handled by showResults.
  if (fromTab) {
    weekTabs.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ---------- RENDER: DIET TAB ---------- */
function renderDiet(diet) {
  dietPanel.textContent = "";
  pendingCounts.diet = null;

  dietPanel.appendChild(el("p", "lead", "Based on your details, this is your estimated calorie intake."));

  if (diet.energy) {
    const e = diet.energy;

    // The number sits in its own span so it can count up
    const amount = el("p", "big-amount");
    amount.appendChild(document.createTextNode("About "));
    const kcalNode = el("span", null, String(e.kcal));
    amount.appendChild(kcalNode);
    amount.appendChild(document.createTextNode(" kcal a day"));
    dietPanel.appendChild(amount);

    countUpWhenVisible("diet", kcalNode, Number(e.kcal), dietPanel);

    const macroList = el("ul", "plain-list");
    macroList.appendChild(el("li", null,
      "Carbohydrate: " + e.macros.carbs.min + " to " + e.macros.carbs.max + " g a day (" +
      e.macros.carbs.pct[0] + " to " + e.macros.carbs.pct[1] + "% of energy)"));
    macroList.appendChild(el("li", null,
      "Protein: about " + e.macros.protein.grams + " g a day (" + e.macros.protein.pct + "% of energy)"));
    macroList.appendChild(el("li", null,
      "Fat: " + e.macros.fat.min + " to " + e.macros.fat.max + " g a day (" +
      e.macros.fat.pct[0] + " to " + e.macros.fat.pct[1] + "% of energy)"));
    dietPanel.appendChild(macroList);

    dietPanel.appendChild(el("p", "day-sets", e.note));
    dietPanel.appendChild(el("p", "source-line", "Energy estimate: " + e.source));
  }

  if (diet.bmiNote) {
    dietPanel.appendChild(el("p", "day-sets", diet.bmiNote));
  }

  addHeading(dietPanel, "What to eat and when");
  const mealList = el("ul", "plain-list");
  diet.meals.forEach(function (meal) {
    const item = el("li");
    item.appendChild(el("strong", null, meal.when + ": "));
    item.appendChild(document.createTextNode(meal.ideas));
    mealList.appendChild(item);
  });
  dietPanel.appendChild(mealList);

  addHeading(dietPanel, "Good habits");
  addList(dietPanel, diet.tips);

  addSource(dietPanel, diet.source);
}

/* ---------- RENDER: HYDRATION TAB ---------- */
function renderHydration(h) {
  hydrationPanel.textContent = "";
  pendingCounts.hydration = null;

  // The amount sits in its own span so it can count up
  const amount = el("p", "big-amount");
  amount.appendChild(document.createTextNode("About "));
  const mlNode = el("span", null, String(h.amountMl));
  amount.appendChild(mlNode);
  amount.appendChild(document.createTextNode(" ml every " + h.everyMinutes + " minutes"));
  hydrationPanel.appendChild(amount);

  countUpWhenVisible("hydration", mlNode, Number(h.amountMl), hydrationPanel);

  hydrationPanel.appendChild(el(
    "p", "amount-detail",
    "while training or playing, based on your weight and climate. Drink more if you are very thirsty."
  ));

  hydrationPanel.appendChild(el("p", "lead", h.positionNote));

  addHeading(hydrationPanel, "Check your own sweat loss");
  hydrationPanel.appendChild(el("p", "lead", h.weighTip));

  addHeading(hydrationPanel, "Good habits");
  addList(hydrationPanel, h.general.concat([h.climateNote]));

  addSource(hydrationPanel, h.source);
}

/* ---------- RENDER: INJURY PREVENTION TAB ---------- */
function renderInjury(inj) {
  injuryPanel.textContent = "";

  injuryPanel.appendChild(el("p", "lead", inj.evidence));
  injuryPanel.appendChild(el("p", "day-sets", inj.schedule));

  addHeading(injuryPanel, "Common injury risks for your position");
  addList(injuryPanel, inj.risks);

  addHeading(injuryPanel, "Your warm-up");
  inj.parts.forEach(function (part) {
    injuryPanel.appendChild(el("h4", "part-title", part.title));
    addList(injuryPanel, part.exercises);
  });

  addHeading(injuryPanel, "Good habits");
  addList(injuryPanel, inj.prevention);

  addSource(injuryPanel, inj.source);
}

/* ---------- SAVING AND READING SETTINGS ---------- */
function readFormValues() {
  const values = {};
  FORM_KEYS.forEach(function (key) {
    values[key] = byId(key).value;
  });
  return values;
}

// Puts saved values into the form. Empty values are skipped.
function writeFormValues(values) {
  FORM_KEYS.forEach(function (key) {
    if (values[key] !== undefined && values[key] !== null && values[key] !== "") {
      byId(key).value = values[key];
    }
  });
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Storage blocked or full: the tool still works, it just will not remember.
  }
}

// Reads only the link settings from the address bar
function readLinkValues() {
  const params = new URLSearchParams(window.location.search);
  const values = {};
  LINK_KEYS.forEach(function (key) {
    if (params.has(key)) values[key] = params.get(key);
  });
  return values;
}

// The address without the "?settings" part
function baseLink() {
  return window.location.href.split("?")[0];
}

function buildLinkParams(state) {
  const params = new URLSearchParams();
  LINK_KEYS.forEach(function (key) {
    if (state[key]) params.set(key, state[key]);
  });
  return params.toString();
}

// Saves everything on this device and keeps the address bar in step
function persist(state) {
  saveState(state);
  try {
    window.history.replaceState(null, "", "?" + buildLinkParams(state));
  } catch (e) {
    // Some browsers do not allow this on local files. Not a problem.
  }
}

/* ---------- CONTEXT BAR ---------- */
function updateContextBar(state, plan) {
  byId("pill-position").textContent = plan.positionLabel;
  byId("pill-age").textContent = "Age " + Number(state.age);
  byId("pill-days").textContent = daysText(plan.daysPerWeek) + " a week";
  byId("pill-level").textContent = plan.levelLabel;
  byId("pill-climate").textContent = "Climate: " + CLIMATE_LABELS[state.climate];
  byId("pill-food").textContent = "Food: " + FOOD_LABELS[state.food];
}

// Rebuilds the parts that depend on climate or food, without a new fitness check
function refreshAfterChange() {
  const hydration = buildHydration(currentState.position, currentState.weight, currentState.climate);
  const diet = buildDiet(
    currentState.position, currentState.weight, currentState.height,
    currentState.food, currentState.gender, currentState.age
  );
  if (hydration) renderHydration(hydration);
  if (diet) renderDiet(diet);
  updateContextBar(currentState, currentPlan);
  byId("climate").value = currentState.climate;
  byId("food").value = currentState.food;
  persist(currentState);
}

byId("pill-climate").addEventListener("click", function () {
  if (!currentState || !currentPlan) return;
  currentState.climate = nextInList(CLIMATE_ORDER, currentState.climate);
  refreshAfterChange();
});

byId("pill-food").addEventListener("click", function () {
  if (!currentState || !currentPlan) return;
  currentState.food = nextInList(FOOD_ORDER, currentState.food);
  refreshAfterChange();
});

byId("pill-reset").addEventListener("click", function () {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Nothing to clear
  }
  try {
    window.history.replaceState(null, "", baseLink());
  } catch (e) {
    // Not allowed on this page, not a problem
  }
  form.reset();
  testForm.reset();
  currentState = null;
  currentPlan = null;
  currentShare = null;
  shareStatus.textContent = "";
  linkNote.textContent = "";
  resumeBtn.classList.add("hidden");
  showScreen("welcome");
});

/* ---------- RESULTS ---------- */
// Builds and shows the whole plan from one set of settings.
// Returns false if any setting is not valid.
function showResults(state) {
  state.climate = state.climate || "warm";
  state.food = state.food || "everything";

  const plan = buildWeeklyPlan(state.position, state.days, state.age, state.level);
  const diet = buildDiet(
    state.position, state.weight, state.height,
    state.food, state.gender, state.age
  );
  const hydration = buildHydration(state.position, state.weight, state.climate);
  const injury = buildInjury(state.position);

  if (!plan || !diet || !hydration || !injury) return false;

  if (state.ratings) plan.ratings = state.ratings;

  currentState = state;
  currentPlan = plan;

  summaryBox.textContent =
    plan.positionLabel + " | Age " + Number(state.age) + " | " +
    Number(state.weight) + " kg | " + Number(state.height) + " cm";

  renderExercisePlan(plan);
  renderDiet(diet);
  renderHydration(hydration);
  renderInjury(injury);
  updateContextBar(state, plan);
  setShareData(state, plan);
  persist(state);

  showTab("exercise");
  showScreen("results");
  scrollToSummary();
  return true;
}

/* ---------- SHARING AND PRINTING ---------- */
// Only the plan name and the link go out. No weight, height, gender or test results.
function setShareData(state, plan) {
  const url = baseLink() + "?" + buildLinkParams(state);
  const text = "My free " + plan.levelLabel.toLowerCase() + " training plan for " +
    plan.positionLabel.toLowerCase() + " on Footballer Optimization.";

  currentShare = { url: url, text: text };
  whatsappLink.href = "https://wa.me/?text=" + encodeURIComponent(text + " " + url);
}

shareBtn.addEventListener("click", function () {
  if (!currentShare) return;

  if (navigator.share) {
    navigator.share({
      title: "Footballer Optimization",
      text: currentShare.text,
      url: currentShare.url
    }).catch(function () {
      // The person cancelled the share sheet. Nothing to do.
    });
    return;
  }

  copyBtn.click();
});

copyBtn.addEventListener("click", function () {
  if (!currentShare) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentShare.url).then(function () {
      shareStatus.textContent = "Link copied. It shows your position and settings, but not your weight, height or gender.";
    }).catch(function () {
      shareStatus.textContent = "Could not copy automatically. Copy the address from the address bar.";
    });
  } else {
    shareStatus.textContent = "Copy the address from the address bar.";
  }
});

printBtn.addEventListener("click", function () {
  window.print();
});

// Opens every tab's content on the printed page, then restores the tabs
window.addEventListener("beforeprint", function () {
  document.body.classList.add("print-all");
});

window.addEventListener("afterprint", function () {
  document.body.classList.remove("print-all");
});

/* ---------- WELCOME AND BACK BUTTONS ---------- */
startBtn.addEventListener("click", function () {
  showScreen("form");
  byId("age").focus();
});

backBtn.addEventListener("click", function () {
  showScreen("welcome");
});

testBackBtn.addEventListener("click", function () {
  showScreen("form");
});

resumeBtn.addEventListener("click", function () {
  const saved = loadSaved();
  if (!saved || !saved.weight) {
    showScreen("form");
    return;
  }
  writeFormValues(saved);
  if (!showResults(saved)) {
    showScreen("form");
  }
});

editBtn.addEventListener("click", function () {
  showScreen("form");
});

/* ---------- STEP 1: YOUR DETAILS ---------- */
// The browser checks the required fields first. If they pass, go to the fitness check.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  formError.textContent = "";

  const saved = loadSaved() || {};
  currentState = Object.assign({}, saved, readFormValues());
  saveState(currentState);

  showScreen("test");
  setUpTest(currentState.gender, currentState.age);
  byId("mile").focus();
});

/* ---------- MILE TIME: TWO BOXES INTO ONE VALUE ---------- */
const mileMin = byId("mile-min");
const mileSec = byId("mile-sec");
const mileHidden = byId("mile");

// Joins the two boxes into "m:ss" for the engine, and shows the world record message
function updateMile() {
  const m = mileMin.value;
  const s = mileSec.value;

  mileSec.setCustomValidity("");

  if (m === "" || s === "") {
    mileHidden.value = "";
    return;
  }

  const secs = Number(s);
  mileHidden.value = m + ":" + (secs < 10 ? "0" : "") + secs;

  const limits = RECORDS[byId("gender").value];
  if (!limits) return;

  const total = Number(m) * 60 + secs;
  if (total < limits.mileSec) {
    const who = byId("gender").value === "female" ? "women's" : "men's";
    mileSec.setCustomValidity(
      "Nobody can beat the " + who + " mile world record of " + formatMile(limits.mileSec) + "."
    );
  }
}

mileMin.addEventListener("input", updateMile);
mileSec.addEventListener("input", updateMile);

/* ---------- TEST SCREEN: MATCH IT TO GENDER AND AGE ---------- */
// Fills the "Strong for ages" lines and sets the input limits.
function setUpTest(gender, age) {
  const band = getAgeBand(age);
  if (!band || !has(FITNESS_NORMS, gender)) return;

  const norms = FITNESS_NORMS[gender][band];
  const start = "Strong for ages " + band + ": ";

  function setText(id, text) {
    const node = byId(id);
    if (node) node.textContent = text;
  }

  setText("good-mile", start + formatMile(norms.mileSec.advanced) + " or faster");
  setText("good-sprint", start + norms.sprintSec.advanced.toFixed(2) + " seconds or faster");
  setText("good-burpees", start + norms.burpees.advanced + " or more");
  setText("benchmark-note", "The strong benchmarks are not official standards. They are " + FITNESS_SOURCE[gender]);

  byId("sprint").min = RECORDS[gender].sprintSec;
  byId("burpees").max = RECORDS[gender].burpees;

  // The mile message depends on gender, so check the boxes again
  updateMile();
}

/* ---------- STEP 2: FITNESS CHECK, THEN THE PLAN ---------- */
testForm.addEventListener("submit", function (event) {
  event.preventDefault();
  testError.textContent = "";

  const state = Object.assign({}, loadSaved() || {}, readFormValues());

  if (!state.weight || !state.height || !state.gender) {
    testError.textContent = "Please go back and enter your gender, weight and height first.";
    return;
  }

  const fitness = getFitnessLevel(
    state.gender,
    state.age,
    byId("mile").value,
    byId("sprint").value,
    byId("burpees").value
  );

  if (!fitness) {
    const limits = RECORDS[state.gender] || RECORDS.male;
    testError.textContent = "Please check your fitness results. Mile time as minutes and seconds, like 8:30, and no faster than " +
      formatMile(limits.mileSec) + ". Sprint between " + limits.sprintSec +
      " and 25 seconds. Burpees a whole number from 0 to " + limits.burpees + ".";
    return;
  }

  state.level = fitness.level;
  state.ratings = fitness.ratings;

  if (!showResults(state)) {
    testError.textContent = "Something is not right with your details. Go back and check them.";
  }
});

/* ---------- WELCOME STATS: COUNT UP WHEN SCROLLED INTO VIEW ---------- */
// Each step takes about a fifth of a second, so small numbers are clearly seen.
function runWelcomeStats() {
  document.querySelectorAll("[data-count]").forEach(function (node) {
    const target = Number(node.dataset.count);
    countUp(node, target, target * 220, true);
  });
}

const statsRow = document.querySelector(".stats");

if (statsRow && "IntersectionObserver" in window) {
  const statsObserver = new IntersectionObserver(function (entries, observer) {
    if (entries[0].isIntersecting) {
      runWelcomeStats();
      observer.disconnect();
    }
  }, { threshold: 0.6 });
  statsObserver.observe(statsRow);
} else {
  runWelcomeStats();
}

/* ---------- ON LOAD: RESTORE SAVED AND SHARED SETTINGS ---------- */
// Settings on this device fill the whole form. A shared link fills in
// the settings it carries; the gender, weight and height must be entered again.
function restoreOnLoad() {
  const saved = loadSaved();
  const fromLink = readLinkValues();
  const hasLink = Object.keys(fromLink).length > 0;

  if (saved) writeFormValues(saved);
  if (hasLink) writeFormValues(fromLink);

  if (saved && saved.level && saved.weight) {
    resumeBtn.classList.remove("hidden");
  }

  if (hasLink && (!saved || !saved.weight)) {
    linkNote.textContent = "Settings from a shared link are filled in. Enter your gender, weight and height to continue.";
  }
}

restoreOnLoad();