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
          ["Breakfast, Skyr & berry oats", "65 g oats, 250 g skyr"],
          ["Lunch, Lemon herb chicken & quinoa", "160 g chicken, 70 g quinoa"],
          ["Dinner, Baked salmon & green beans", "165 g salmon, 220 g veg"]
        ]
      },
      upper: {
        kcal: "2,440",
        delta: "+260 kcal",
        isBase: false,
        workout: "Upper Body, 18 sets logged (52 min)",
        protein: { g: "162 g", pct: 74 },
        carbs: { g: "272 g", pct: 71 },
        fat: { g: "78 g", pct: 74 },
        meals: [
          ["Breakfast, Skyr & berry oats", "80 g oats, 260 g skyr"],
          ["Lunch, Lemon herb chicken & quinoa", "175 g chicken, 95 g quinoa"],
          ["Dinner, Baked salmon & green beans", "170 g salmon, 240 g veg"]
        ]
      },
      legs: {
        kcal: "2,600",
        delta: "+420 kcal",
        isBase: false,
        workout: "Heavy Leg Day, Squats, RDL & leg press",
        protein: { g: "168 g", pct: 79 },
        carbs: { g: "306 g", pct: 84 },
        fat: { g: "78 g", pct: 74 },
        meals: [
          ["Breakfast, Skyr & berry oats", "95 g oats, 280 g skyr"],
          ["Lunch, Lemon herb chicken & quinoa", "185 g chicken, 115 g quinoa"],
          ["Dinner, Baked salmon & roasted potatoes", "175 g salmon, 290 g potato"]
        ]
      },
      run: {
        kcal: "2,720",
        delta: "+540 kcal",
        isBase: false,
        workout: "Endurance, 60 min steady run logged",
        protein: { g: "160 g", pct: 72 },
        carbs: { g: "340 g", pct: 94 },
        fat: { g: "79 g", pct: 76 },
        meals: [
          ["Breakfast, Skyr, oats & banana", "105 g oats, 1 banana"],
          ["Lunch, Lemon herb chicken & rice", "175 g chicken, 130 g rice"],
          ["Dinner, Baked salmon & roasted potatoes", "170 g salmon, 320 g potato"]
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
        status: "PASS: Original recipe kept",
        excluded: false,
        text: "Chicken pesto pasta with parmesan and pine nuts passes every active rule and scales directly to your daily protein and calorie target."
      },
      nut: {
        status: "SWAPPED: Pine nuts replaced",
        excluded: false,
        text: "Tree-nut allergy active: VITA swaps pine nuts for roasted pumpkin seeds and works out the nutrition again before sizing portions."
      },
      halal: {
        status: "CHECKED: Non-halal ingredients filtered",
        excluded: false,
        text: "Halal rule active: pork, gelatine, and wine sauces are blocked at ingredient level; chicken and pasta dishes stay. You buy the halal meat yourself."
      },
      coeliac: {
        status: "SWAPPED: Gluten-free pasta used",
        excluded: false,
        text: "Coeliac rule active: wheat pasta is replaced with gluten-free pasta. You still check the packet. If a dish cannot be swapped cleanly, it is dropped."
      },
      airfryer: {
        status: "ADAPTED: Oven step routed to air fryer",
        excluded: false,
        text: "Only hob and air fryer selected in your kitchen profile: recipes that require a full oven are adapted or left out before your week is planned."
      },
      dairy: {
        status: "EXCLUDED: Dish replaced in plan",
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
        const label = `${info.equip}, ${info.muscle}`;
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

  /* 8. Say it: sample sentences (say-it-snap-it.html) */
  const sayDemo = document.getElementById("sayDemo");
  if (sayDemo) {
    const answers = {
      two: ["<strong>Two things done.</strong> Weight saved: 81.4 kg. Milk is on your list.", "Two wishes in one sentence are two steps. You can take back each one."],
      set: ["<strong>Saved:</strong> 80 kilos, 8 times.", "In a workout, the set is written down like one you tick yourself."],
      cook: ["<strong>Timer is running:</strong> 10 minutes.", "While you cook, only a small strip shows. The recipe stays where it is."],
      allergy: ["<strong>Remove nuts from your allergies?</strong> Your plan could then have dishes with nuts. Yes or no?", "Nothing changes before you say yes."],
      advice: ["<strong>I can’t advise you on that.</strong> Your coach, nutritionist or doctor can. Shall I open your week?", "It does things for you. It does not judge what is healthy for you."],
    };
    const chips = sayDemo.querySelectorAll("[data-say]");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const [text, why] = answers[chip.dataset.say];
        chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        document.getElementById("sayText").innerHTML = text;
        document.getElementById("sayWhy").textContent = why;
      });
    });
  }

  /* 9. Website effects. The rules are in the design book, "Website effects".
     Each one is off with less movement; the page is complete without them. */
  const wideScreen = window.matchMedia("(min-width: 821px) and (min-height: 620px)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* How far a tall track has been scrolled, 0 to 1. The bar at the top is 72 high */
  const trackProgress = (track) => {
    const room = track.offsetHeight - (window.innerHeight - 72);
    return room > 0 ? Math.min(1, Math.max(0, (72 - track.getBoundingClientRect().top) / room)) : 0;
  };
  const onScroll = (fn) => {
    let waiting = false;
    const run = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        fn();
      });
    };
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run, { passive: true });
  };

  /* Line of words, with a button to stop it */
  const marquee = document.getElementById("sayMarquee");
  if (marquee && !prefersReducedMotion) {
    const row = marquee.querySelector(".marquee-row");
    const belt = document.createElement("div");
    const copy = row.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    copy.removeAttribute("aria-label");
    belt.className = "marquee-belt";
    row.replaceWith(belt);
    belt.append(row, copy);
    const stop = document.createElement("button");
    stop.type = "button";
    stop.className = "btn btn-secondary btn-sm";
    stop.textContent = "Stop the line";
    stop.addEventListener("click", () => {
      stop.textContent = marquee.classList.toggle("is-paused") ? "Move the line" : "Stop the line";
    });
    marquee.append(stop);
    marquee.classList.add("is-live");
  }

  /* Sideways scroll. On a phone it is a row to swipe */
  const dayTrack = document.querySelector(".day-track");
  if (dayTrack) {
    const row = dayTrack.querySelector(".day-row");
    const move = () => {
      if (dayTrack.classList.contains("is-live")) {
        const extra = Math.max(0, row.scrollWidth - document.documentElement.clientWidth);
        row.style.transform = `translateX(${(-extra * trackProgress(dayTrack)).toFixed(1)}px)`;
      }
    };
    const setUp = () => {
      const live = wideScreen.matches && !prefersReducedMotion;
      dayTrack.classList.toggle("is-live", live);
      dayTrack.style.height = "";
      row.style.transform = "";
      if (live) {
        row.removeAttribute("tabindex");
        dayTrack.style.height = `${window.innerHeight - 72 + Math.max(0, row.scrollWidth - document.documentElement.clientWidth)}px`;
        move();
      } else {
        row.tabIndex = 0;
      }
    };
    setUp();
    window.addEventListener("resize", setUp, { passive: true });
    onScroll(move);
  }

  /* The film follows the scroll. On a phone it is a normal film with a play button */
  const scrub = document.getElementById("scrub");
  const film = document.getElementById("scrubVideo");
  if (scrub && film) {
    const steps = scrub.querySelectorAll(".scrub-steps li");
    let source = null;
    const follow = () => {
      if (!scrub.classList.contains("is-live") || !film.duration) return;
      const p = trackProgress(scrub);
      film.currentTime = p * (film.duration - 0.05);
      const now = Array.from(steps).findLastIndex((s) => p >= Number(s.dataset.from));
      steps.forEach((s, i) => s.classList.toggle("is-now", i === now));
    };
    const setUp = () => {
      const live = wideScreen.matches && !prefersReducedMotion;
      scrub.classList.toggle("is-live", live);
      film.controls = !live;
      if (live && !source) {
        /* The whole film is loaded first, so jumping in it works on every server */
        source = fetch(film.src)
          .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("film"))))
          .then((b) => {
            film.src = URL.createObjectURL(b);
          })
          .catch(() => {});
      }
      if (live) {
        film.pause();
        follow();
      }
    };
    film.addEventListener("loadedmetadata", follow);
    setUp();
    wideScreen.addEventListener("change", setUp);
    onScroll(follow);
  }

  /* Text mask: the films play only while you can see them */
  const maskFilms = document.querySelectorAll("video[data-mask]");
  const maskToggle = document.getElementById("maskToggle");
  if (maskFilms.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      if (maskToggle) maskToggle.hidden = true;
    } else {
      let paused = false;
      let visible = false;
      const update = () => maskFilms.forEach((v) => (visible && !paused ? v.play().catch(() => {}) : v.pause()));
      new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        update();
      }).observe(maskFilms[0].closest(".text-mask"));
      if (maskToggle) {
        maskToggle.addEventListener("click", () => {
          paused = !paused;
          maskToggle.textContent = paused ? "Play the film" : "Pause the film";
          update();
        });
      }
    }
  }

  /* Short animations: they play only while you can see them. With less movement they wait for the button */
  document.querySelectorAll(".web-film").forEach((film) => {
    if (!("IntersectionObserver" in window)) return;
    const video = film.querySelector("video");
    const button = document.createElement("button");
    let wanted = !prefersReducedMotion;
    let visible = false;
    const update = () => {
      button.textContent = wanted ? "Pause the film" : "Play the film";
      if (visible && wanted) video.play().catch((e) => { if (e.name === "NotAllowedError") { wanted = false; button.textContent = "Play the film"; } });
      else video.pause();
    };
    button.type = "button";
    button.className = "btn btn-secondary btn-sm";
    button.addEventListener("click", () => { wanted = !wanted; visible = true; update(); });
    video.controls = false;
    film.append(button);
    new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }, { threshold: 0.25 }).observe(video);
  });

  /* Dark and light: move the line, or press a button to see one of them whole */
  document.querySelectorAll("[data-look]").forEach((look) => {
    const pic = look.querySelector(".look-pic");
    const line = document.createElement("input");
    const grip = document.createElement("span");
    const choice = document.createElement("div");
    let sweep = 0;
    line.type = "range";
    line.min = "0";
    line.max = "100";
    line.value = "50";
    line.setAttribute("aria-label", "Line between the dark and the light picture");
    grip.className = "look-grip";
    grip.setAttribute("aria-hidden", "true");
    grip.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7l-5 5 5 5"/><path d="M15 7l5 5-5 5"/></svg>';
    choice.className = "look-choice";
    const buttons = [["Dark", 100], ["Light", 0]].map(([text, to]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.addEventListener("click", () => glide(Number(line.value) === to ? 50 : to));
      choice.append(b);
      return [b, to];
    });
    const show = (x, touched) => {
      line.value = String(Math.round(x));
      /* The middle of the 56 wide grip is where the finger is */
      const w = pic.clientWidth;
      const at = touched && x > 0 && x < 100 ? ((28 + (x / 100) * (w - 56)) / w) * 100 : x;
      look.style.setProperty("--x", `${at}%`);
      line.setAttribute("aria-valuetext", x >= 99.5 ? "All dark" : x <= 0.5 ? "All light" : `${Math.round(x)}% dark`);
      buttons.forEach(([b, to]) => b.setAttribute("aria-pressed", String(Math.round(x) === to)));
    };
    const glide = (to) => {
      cancelAnimationFrame(sweep);
      if (prefersReducedMotion) return show(to);
      const from = Number(line.value);
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, Math.max(0, (t - start) / 700));
        show(from + (to - from) * (1 - (1 - p) ** 3));
        if (p < 1) sweep = requestAnimationFrame(step);
      };
      sweep = requestAnimationFrame(step);
    };
    line.addEventListener("input", () => {
      cancelAnimationFrame(sweep);
      show(Number(line.value), true);
    });
    pic.append(grip, line);
    look.append(choice);
    show(50);
    /* The first time you see it, the light comes in once */
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      show(100);
      const seen = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        glide(50);
      }, { threshold: 0.35 });
      seen.observe(pic);
    }
  });

  /* Tilt card: at most 5 degrees, only with a mouse. A picture that is being moved stays still */
  if (mouse && !prefersReducedMotion) {
    document.querySelectorAll("[data-tilt], .shot .look, .shot > img, .look-row .look, .loop-screen-col .look, .studio-card, .snap-phone, .photo:not(.day-card .photo)").forEach((card) => {
      card.dataset.tilt = "";
      card.classList.add("is-live");
      card.addEventListener("pointermove", (e) => {
        if (e.buttons) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
})();
