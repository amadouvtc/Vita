/* ==========================================================================
   VITA Devices — Interactive Controls (Zero external dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Mobile Navigation Drawer */
  const menuBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", () => {
      const open = !drawer.classList.contains("is-open");
      drawer.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        menuBtn.focus();
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* 2. Hero Closed-Loop Live Instrument (Sample Day Demonstration) */
  const loopInstrument = document.getElementById("closedLoopDemo");
  if (loopInstrument) {
    const scenarios = {
      rest: {
        kcal: "2,180",
        delta: "Base target",
        isBase: true,
        workout: "Rest day — no training logged",
        protein: { g: "155 g", pct: 68 },
        carbs: { g: "215 g", pct: 54 },
        fat: { g: "78 g", pct: 74 },
        meals: [
          ["Breakfast · Skyr & berry oats", "65 g oats · 250 g skyr"],
          ["Lunch · Lemon herb chicken & quinoa", "160 g chicken · 70 g quinoa"],
          ["Dinner · Baked salmon & green beans", "165 g salmon · 220 g veg"]
        ]
      },
      upper: {
        kcal: "2,440",
        delta: "+260 kcal",
        isBase: false,
        workout: "Upper Body · 18 sets logged (52 min)",
        protein: { g: "162 g", pct: 74 },
        carbs: { g: "272 g", pct: 71 },
        fat: { g: "78 g", pct: 74 },
        meals: [
          ["Breakfast · Skyr & berry oats", "80 g oats · 260 g skyr"],
          ["Lunch · Lemon herb chicken & quinoa", "175 g chicken · 95 g quinoa"],
          ["Dinner · Baked salmon & green beans", "170 g salmon · 240 g veg"]
        ]
      },
      legs: {
        kcal: "2,600",
        delta: "+420 kcal",
        isBase: false,
        workout: "Heavy Leg Day · Squats, RDL & leg press",
        protein: { g: "168 g", pct: 79 },
        carbs: { g: "306 g", pct: 84 },
        fat: { g: "78 g", pct: 74 },
        meals: [
          ["Breakfast · Skyr & berry oats", "95 g oats · 280 g skyr"],
          ["Lunch · Lemon herb chicken & quinoa", "185 g chicken · 115 g quinoa"],
          ["Dinner · Baked salmon & roasted potatoes", "175 g salmon · 290 g potato"]
        ]
      },
      run: {
        kcal: "2,720",
        delta: "+540 kcal",
        isBase: false,
        workout: "Endurance · 60 min steady run logged",
        protein: { g: "160 g", pct: 72 },
        carbs: { g: "340 g", pct: 94 },
        fat: { g: "79 g", pct: 76 },
        meals: [
          ["Breakfast · Skyr, oats & banana", "105 g oats · 1 banana"],
          ["Lunch · Lemon herb chicken & rice", "175 g chicken · 130 g rice"],
          ["Dinner · Baked salmon & roasted potatoes", "170 g salmon · 320 g potato"]
        ]
      }
    };

    const tabs = loopInstrument.querySelectorAll(".loop-tab");
    const elKcal = document.getElementById("loopKcal");
    const elDelta = document.getElementById("loopDelta");
    const elWorkout = document.getElementById("loopWorkout");
    const elPVal = document.getElementById("loopProteinVal");
    const elCVal = document.getElementById("loopCarbsVal");
    const elFVal = document.getElementById("loopFatVal");
    const elPBar = document.getElementById("loopProteinBar");
    const elCBar = document.getElementById("loopCarbsBar");
    const elFBar = document.getElementById("loopFatBar");
    const elMeals = document.getElementById("loopMeals");

    const applyScenario = (key) => {
      const s = scenarios[key];
      if (!s) return;
      tabs.forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.dataset.day === key));
      });
      if (elKcal) elKcal.textContent = s.kcal;
      if (elDelta) {
        elDelta.textContent = s.delta;
        elDelta.classList.toggle("is-base", s.isBase);
      }
      if (elWorkout) elWorkout.textContent = s.workout;
      if (elPVal) elPVal.textContent = s.protein.g;
      if (elCVal) elCVal.textContent = s.carbs.g;
      if (elFVal) elFVal.textContent = s.fat.g;
      if (elPBar) elPBar.style.width = s.protein.pct + "%";
      if (elCBar) elCBar.style.width = s.carbs.pct + "%";
      if (elFBar) elFBar.style.width = s.fat.pct + "%";
      if (elMeals) {
        elMeals.innerHTML = s.meals
          .map(
            ([name, portion]) =>
              `<div class="loop-meal-row"><span class="loop-meal-name">${name}</span><span class="loop-meal-portion">${portion}</span></div>`
          )
          .join("");
      }
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => applyScenario(btn.dataset.day));
    });
  }

  /* 3. Deterministic Food Rule Tester (Chalk Section on Home) */
  const ruleTester = document.getElementById("foodRuleTester");
  if (ruleTester) {
    const rules = {
      default: {
        status: "PASS · Original recipe kept",
        excluded: false,
        text: "Chicken pesto pasta with parmesan and pine nuts passes every active rule and scales directly to your daily protein and calorie target."
      },
      nut: {
        status: "SWAPPED · Pine nuts replaced",
        excluded: false,
        text: "Tree-nut allergy active: VITA swaps pine nuts for roasted pumpkin seeds and works out the nutrition again before sizing portions."
      },
      halal: {
        status: "CHECKED · Non-halal ingredients filtered",
        excluded: false,
        text: "Halal rule active: pork, gelatine, and wine sauces are blocked at ingredient level; chicken and pasta dishes stay. You buy the halal meat yourself."
      },
      coeliac: {
        status: "SWAPPED · Gluten-free pasta used",
        excluded: false,
        text: "Coeliac rule active: wheat pasta is replaced with gluten-free pasta. You still check the packet. If a dish cannot be swapped cleanly, it is dropped."
      },
      airfryer: {
        status: "ADAPTED · Oven step routed to air fryer",
        excluded: false,
        text: "Only hob and air fryer selected in your kitchen profile: recipes that require a full oven are adapted or left out before your week is planned."
      },
      dairy: {
        status: "EXCLUDED · Dish replaced in plan",
        excluded: true,
        text: "Milk allergy active: parmesan and cream cannot be swapped without breaking this dish, so VITA removes it completely and selects a dairy-free main instead."
      }
    };

    const chips = ruleTester.querySelectorAll(".rule-chip");
    const statusEl = document.getElementById("ruleStatus");
    const textEl = document.getElementById("ruleText");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.rule;
        const r = rules[key];
        if (!r) return;
        chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        if (statusEl) {
          statusEl.textContent = r.status;
          statusEl.classList.toggle("is-excluded", r.excluded);
        }
        if (textEl) textEl.textContent = r.text;
      });
    });
  }

  /* 4. Interactive Male & Female Blender Exercise Studio */
  const studio = document.getElementById("exerciseStudio");
  if (studio) {
    const exercises = {
      "0043": { name: "Barbell back squat", equip: "Barbell", muscle: "Quads & glutes" },
      "0025": { name: "Bench press", equip: "Barbell", muscle: "Pectorals & triceps" },
      "0032": { name: "Deadlift", equip: "Barbell", muscle: "Glutes & posterior chain" },
      "2330": { name: "Lat pulldown", equip: "Cable machine", muscle: "Latissimus dorsi" },
      "0085": { name: "Romanian deadlift", equip: "Barbell", muscle: "Hamstrings & glutes" },
      "0294": { name: "Biceps curl", equip: "Dumbbells", muscle: "Biceps" },
      "0334": { name: "Lateral raise", equip: "Dumbbells", muscle: "Side shoulders" },
      "0251": { name: "Chest dip", equip: "Body weight", muscle: "Chest & triceps" }
    };

    const tabs = studio.querySelectorAll(".ex-tab");
    const vidFemale = document.getElementById("studioFemaleVideo");
    const vidMale = document.getElementById("studioMaleVideo");
    const muscleFemale = document.getElementById("studioFemaleMeta");
    const muscleMale = document.getElementById("studioMaleMeta");
    const playToggle = document.getElementById("studioPlayToggle");

    let isPaused = prefersReducedMotion;

    const syncPlayback = () => {
      [vidFemale, vidMale].forEach((v) => {
        if (!v) return;
        if (isPaused) {
          v.pause();
        } else {
          v.play().catch(() => {});
        }
      });
      if (playToggle) {
        playToggle.textContent = isPaused ? "Play videos" : "Pause videos";
        playToggle.setAttribute("aria-pressed", String(isPaused));
      }
    };

    if (prefersReducedMotion) {
      syncPlayback();
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.ex;
        const info = exercises[id];
        if (!info) return;
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        if (vidFemale) {
          vidFemale.src = `assets/video/exercises/${id}_female.mp4`;
          vidFemale.load();
        }
        if (vidMale) {
          vidMale.src = `assets/video/exercises/${id}_male.mp4`;
          vidMale.load();
        }
        const label = `${info.equip} · ${info.muscle}`;
        if (muscleFemale) muscleFemale.textContent = label;
        if (muscleMale) muscleMale.textContent = label;
        syncPlayback();
      });
    });

    if (playToggle) {
      playToggle.addEventListener("click", () => {
        isPaused = !isPaused;
        syncPlayback();
      });
    }
  }

  /* 5. Pro Role Permission Inspector (pro.html) */
  const roleInspector = document.getElementById("roleInspector");
  if (roleInspector) {
    const roles = {
      coach: {
        title: "Coach",
        desc: "Sees how the client trains and changes the training plan.",
        perms: [
          ["Training plan", "change"],
          ["How recovery is counted", "change"],
          ["Workouts", "see"],
          ["Weight & measurements", "see"],
          ["Meals & food targets", "see"],
          ["Medicines, pregnancy, photos", "never"]
        ]
      },
      nutritionist: {
        title: "Nutritionist",
        desc: "Sets the food targets and vitamins, takes foods off the list, changes meals and gives own recipes.",
        perms: [
          ["Calories, protein and fat", "change"],
          ["Vitamin & mineral amounts", "change"],
          ["Foods to avoid", "change"],
          ["Meals & own recipes", "change"],
          ["Training, weight & supplements", "see"],
          ["Medicines, pregnancy, photos", "never"]
        ]
      },
      cook: {
        title: "Cook",
        desc: "Sees what to cook and what must not be in it, picks other dishes and gives own recipes.",
        perms: [
          ["Meals", "change"],
          ["Own recipes for the client", "change"],
          ["Allergies, diet & tastes", "see"],
          ["Kitchen appliances", "see"],
          ["Weight, workouts, supplements", "never"],
          ["Medicines, pregnancy, photos", "never"]
        ]
      }
    };

    const tabs = roleInspector.querySelectorAll(".role-tab");
    const titleEl = document.getElementById("roleTitle");
    const descEl = document.getElementById("roleDesc");
    const gridEl = document.getElementById("rolePerms");

    const renderRole = (key) => {
      const r = roles[key];
      if (!r) return;
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.role === key)));
      if (titleEl) titleEl.textContent = r.title;
      if (descEl) descEl.textContent = r.desc;
      if (gridEl) {
        gridEl.innerHTML = r.perms
          .map(
            ([label, can]) =>
              `<div class="perm-item ${can === "never" ? "is-hidden" : "is-allowed"}"><span>${label}</span><span class="perm-state">${{ change: "Can change", see: "Can see", never: "Never" }[can]}</span></div>`
          )
          .join("");
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderRole(tab.dataset.role));
    });
  }

  /* 6. Copy Email Buttons (contact.html) */
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.dataset.email;
      if (!email) return;
      const done = () => {
        const orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(done);
      } else {
        done();
      }
    });
  });
  /* 7. Editorial Reading Progress Bar (blog articles) */
  const progressBar = document.getElementById("readProgress");
  if (progressBar && !prefersReducedMotion) {
    const updateProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }
})();
