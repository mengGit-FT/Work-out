const schedule = [
  {
    day: "MON",
    name: "Monday",
    num: "01",
    focus: "Chest + Triceps",
    exercises: [
      { name: "Bench Press", note: "Compound push", badge: "4×10" },
      { name: "Dumbbell Fly", note: "Chest isolation", badge: "4×10" },
      { name: "Triceps Dips", note: "Bodyweight", badge: "4×10" },
    ],
  },
  {
    day: "TUE",
    name: "Tuesday",
    num: "02",
    focus: "Back + Biceps",
    exercises: [
      { name: "Pull-ups", note: "Vertical pull", badge: "4×10" },
      { name: "Deadlifts", note: "Full posterior chain", badge: "4×10" },
      { name: "Bent-over Rows", note: "Horizontal pull", badge: "4×10" },
      { name: "Lat Pulldown", note: "Lat width", badge: "4×10" },
      { name: "Barbell Curls", note: "Bicep peak", badge: "4×10" },
    ],
  },
  {
    day: "WED",
    name: "Wednesday",
    num: "03",
    focus: "Legs + Core",
    exercises: [
      { name: "Squats", note: "Focus on heavy squats", badge: "Heavy" },
      { name: "Leg Press", note: "Focus on heavy squats", badge: "Heavy" },
      { name: "Lunges", note: "Focus on heavy squats", badge: "Heavy" },
      { name: "Leg Curls", note: "Focus on heavy squats", badge: "Heavy" },
      { name: "Calf Raises", note: "Focus on heavy squats", badge: "Heavy" },
      { name: "Planks", note: "Core stability", badge: "Heavy" },
    ],
  },
  {
    day: "THU",
    name: "Thursday",
    num: "04",
    focus: "Shoulder + Abs",
    exercises: [
      {
        name: "Shoulder Press",
        note: "Moderate weight, control motion",
        badge: "3×12",
      },
      {
        name: "Lateral Raises",
        note: "Moderate weight, control motion",
        badge: "3×12",
      },
      {
        name: "Crunches",
        note: "Moderate weight, control motion",
        badge: "3×20",
      },
    ],
  },
  {
    day: "FRI",
    name: "Friday",
    num: "05",
    focus: "Full Body / HIIT",
    exercises: [
      {
        name: "Military Press",
        note: "Short rest between rounds",
        badge: "4–5 rds",
      },
      {
        name: "Lateral Raises",
        note: "Short rest between rounds",
        badge: "4–5 rds",
      },
      {
        name: "Front Raises",
        note: "Short rest between rounds",
        badge: "4–5 rds",
      },
      {
        name: "Cable Crunches",
        note: "Short rest between rounds",
        badge: "4–5 rds",
      },
    ],
  },
  {
    day: "SAT",
    name: "Saturday",
    num: "06",
    focus: "Arms + Cardio",
    exercises: [
      {
        name: "Superset Curls + Triceps Extension",
        note: "Keep intensity high",
        badge: "Superset",
      },
      { name: "Rope Hammer Curls", note: "Keep intensity high", badge: "3×12" },
      {
        name: "20–30 min Jog or Cycling",
        note: "Steady state cardio",
        badge: "Cardio",
      },
    ],
  },
  {
    day: "SUN",
    name: "Sunday",
    num: "07",
    focus: "Rest Day",
    rest: true,
    exercises: [],
  },
];

// Track checked state
const checked = {};
schedule.forEach((d) => {
  checked[d.day] = new Array(d.exercises.length).fill(false);
});

let activeDay = "MON";

// Determine today's tab
const dayMap = {
  1: "MON",
  2: "TUE",
  3: "WED",
  4: "THU",
  5: "FRI",
  6: "SAT",
  0: "SUN",
};
const todayKey = dayMap[new Date().getDay()];
if (todayKey) activeDay = todayKey;

function totalSets() {
  return schedule.reduce((sum, d) => {
    return (
      sum +
      d.exercises.reduce((s, ex) => {
        const n = parseInt(ex.badge);
        return s + (isNaN(n) ? 3 : n);
      }, 0)
    );
  }, 0);
}

function totalDone() {
  return schedule.reduce((sum, d) => {
    return sum + (checked[d.day] || []).filter(Boolean).length;
  }, 0);
}

function renderTabs() {
  const container = document.getElementById("dayTabs");
  container.innerHTML = "";
  schedule.forEach((d) => {
    const btn = document.createElement("button");
    btn.className =
      "tab-btn" +
      (d.rest ? " rest-tab" : "") +
      (d.day === activeDay ? " active" : "");
    btn.innerHTML = `<span class="tab-day-label">${d.num}</span>${d.day}`;
    btn.onclick = () => {
      activeDay = d.day;
      render();
    };
    container.appendChild(btn);
  });
}

function renderPanel() {
  const panel = document.getElementById("schedulePanel");
  const d = schedule.find((x) => x.day === activeDay);

  if (d.rest) {
    panel.innerHTML = `
    <div class="panel-header">
      <div class="panel-day-info">
        <div class="panel-day-num">${d.num}</div>
        <div>
          <div class="panel-day-name">${d.name}</div>
          <div class="panel-focus">${d.focus}</div>
        </div>
      </div>
      <div class="panel-badge" style="border-color:rgba(0,191,165,0.35);background:rgba(0,191,165,0.07);color:var(--teal)">Rest Day</div>
    </div>
    <div class="rest-panel slide-in">
      <div class="rest-emoji">🌿</div>
      <div class="rest-title">Recovery Day</div>
      <div class="rest-desc">Light stretching, swimming, or walking.<br>Help your muscles repair and grow stronger.<br><br>Stay hydrated · Sleep well · Eat clean</div>
    </div>`;
    return;
  }

  const doneArr = checked[d.day];
  const doneCount = doneArr.filter(Boolean).length;
  const total = d.exercises.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  const rows = d.exercises
    .map(
      (ex, i) => `
  <div class="ex-row ${doneArr[i] ? "done-row" : ""}" id="exrow-${d.day}-${i}">
      <div class="ex-num">${String(i + 1).padStart(2, "0")}</div>
    <div class="ex-info">
      <div class="ex-name">${ex.name}</div>
      <div class="ex-meta">${ex.note}</div>
    </div>
    <div class="ex-badge">${ex.badge}</div>
    <div class="ex-check ${doneArr[i] ? "done" : ""}" onclick="toggleCheck('${d.day}', ${i})" title="Mark done">
      ${doneArr[i] ? "✓" : ""}
    </div>
  </div>`,
    )
    .join("");

  panel.innerHTML = `
  <div class="panel-header">
    <div class="panel-day-info">
      <div class="panel-day-num">${d.num}</div>
      <div>
        <div class="panel-day-name">${d.name}</div>
        <div class="panel-focus">${d.focus}</div>
      </div>
    </div>
    <div class="panel-badge">${d.focus}</div>
  </div>
  <div class="ex-count-bar">
    <strong>${total}</strong> Exercises &nbsp;·&nbsp; <strong>${doneCount}</strong> Done
  </div>
  <div class="exercise-list slide-in">${rows}</div>
  <div class="progress-wrap">
    <div class="progress-label">
      <span>Progress</span>
      <strong>${pct}%</strong>
    </div>
    <div class="progress-track">
      <div class="progress-fill" id="pfill" style="width:${pct}%"></div>
    </div>
  </div>`;
}

function updateStats() {
  document.getElementById("totalSets").textContent = totalSets();
  document.getElementById("doneCount").textContent = totalDone();
}

function render() {
  renderTabs();
  renderPanel();
  updateStats();
}

function toggleCheck(dayKey, idx) {
  checked[dayKey][idx] = !checked[dayKey][idx];
  render();
}

// Particles
function spawnParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    animation-duration:${8 + Math.random() * 14}s;
    animation-delay:${Math.random() * 10}s;
    opacity:${Math.random() * 0.4};
  `;
    container.appendChild(p);
  }
}

spawnParticles();
render();
