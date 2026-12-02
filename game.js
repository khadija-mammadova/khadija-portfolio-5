document.addEventListener("DOMContentLoaded", () => {
  const storageKey = "khadijaPortfolioMultiverseV1";
  const totalMissions = gameData.missions.length;
  const missionById = new Map(gameData.missions.map(mission => [mission.id, mission]));
  const completedMissions = new Set();
  let selectedDimension = "physics";
  let selectedMissionId = null;
  let storageMessage = "";
  let matchIndex = -1;
  let rhythmInterval = null;
  let rhythmTimeout = null;
  let rhythmAudioContext = null;

  const element = id => document.getElementById(id);

  function setStorageMessage(message) {
    storageMessage = message;
    element("storage-status").textContent = storageMessage;
  }

  function loadProgress() {
    let saved;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch (error) {
      setStorageMessage("This browser could not access local storage. Progress will remain for this visit only.");
      return;
    }

    if (saved === null) return;

    try {
      const parsed = JSON.parse(saved);
      if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.completed)) {
        throw new Error("Saved progress has an unexpected format.");
      }

      parsed.completed.forEach(id => {
        if (missionById.has(id)) completedMissions.add(id);
      });
    } catch (error) {
      completedMissions.clear();
      setStorageMessage("Saved progress was unreadable, so this visit starts fresh. You can continue without losing access to any mission.");
      try {
        window.localStorage.removeItem(storageKey);
      } catch (removeError) {
        setStorageMessage("Saved progress was unreadable and could not be cleared. You can still play, but progress will remain temporary.");
      }
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        version: 1,
        completed: [...completedMissions]
      }));
      setStorageMessage("Progress saves in this browser.");
    } catch (error) {
      setStorageMessage("Browser storage is unavailable. Progress is active for this visit but could not be saved.");
    }
  }

  function makeElement(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeButton(label, className, onClick) {
    const button = makeElement("button", className, label);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  }

  function addLabeledRange(container, id, labelText, min, max, step, value, formatValue) {
    const label = makeElement("label", "control-label");
    label.htmlFor = id;
    label.appendChild(makeElement("span", "", labelText));
    const input = makeElement("input");
    input.type = "range";
    input.id = id;
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const readout = makeElement("strong", "control-readout", formatValue(Number(value)));
    label.append(input, readout);
    container.appendChild(label);
    return { input, readout };
  }

  function updateReadout(control, formatValue) {
    control.readout.textContent = formatValue(Number(control.input.value));
  }

  function getCurrentMission() {
    return missionById.get(selectedMissionId);
  }

  function renderDimensionPicker() {
    const picker = element("dimension-picker");
    picker.replaceChildren();

    Object.entries(gameData.dimensions).forEach(([id, dimension]) => {
      const button = makeElement("button", "dimension-button");
      button.type = "button";
      button.setAttribute("aria-pressed", String(selectedDimension === id));
      button.appendChild(makeElement("span", "dimension-symbol", dimension.symbol));
      const copy = makeElement("span", "dimension-copy");
      copy.append(
        makeElement("strong", "", dimension.label),
        makeElement("small", "", `${gameData.missions.filter(mission => mission.dimension === id).length} missions`)
      );
      button.appendChild(copy);
      button.addEventListener("click", () => selectDimension(id));
      picker.appendChild(button);
    });

    element("dimension-introduction").textContent = gameData.dimensions[selectedDimension].introduction;
  }

  function selectDimension(dimensionId) {
    stopRhythmPreview("");
    selectedDimension = dimensionId;
    const firstMission = gameData.missions.find(mission => mission.dimension === dimensionId);
    selectedMissionId = firstMission ? firstMission.id : null;
    renderAll();
  }

  function renderMissionList() {
    const list = element("mission-list");
    list.replaceChildren();
    const missions = gameData.missions.filter(mission => mission.dimension === selectedDimension);

    missions.forEach(mission => {
      const complete = completedMissions.has(mission.id);
      const button = makeElement("button", `mission-select${complete ? " is-complete" : ""}`);
      button.type = "button";
      button.setAttribute("aria-current", String(selectedMissionId === mission.id));
      button.setAttribute("aria-label", `Mission ${gameData.missions.indexOf(mission) + 1}: ${mission.title}${complete ? ", complete" : ""}`);
      button.append(
        makeElement("span", "mission-number", String(gameData.missions.indexOf(mission) + 1).padStart(2, "0")),
        makeElement("span", "mission-select-title", mission.title),
        makeElement("span", "mission-state", complete ? "✓ Complete" : "Explore")
      );
      button.addEventListener("click", () => {
        stopRhythmPreview("");
        selectedMissionId = mission.id;
        renderMissionList();
        renderMission();
      });
      list.appendChild(button);
    });
  }

  function createHint(mission) {
    const details = makeElement("details", "mission-hint");
    details.appendChild(makeElement("summary", "", "Need a hint?"));
    details.appendChild(makeElement("p", "", mission.hint));
    return details;
  }

  function markAnswer(mission, isCorrect, feedback, selectedButton) {
    const feedbackElement = element("mission-feedback");
    feedbackElement.className = `mission-feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
    feedbackElement.textContent = isCorrect
      ? `✓ Correct. ${feedback}`
      : `Not quite yet. Adjust your answer and try again. ${feedback}`;

    if (selectedButton) {
      selectedButton.parentElement.querySelectorAll(".choice-button").forEach(button => {
        button.classList.remove("correct", "incorrect");
        button.setAttribute("aria-pressed", "false");
      });
      selectedButton.classList.toggle("correct", isCorrect);
      selectedButton.classList.toggle("incorrect", !isCorrect);
      selectedButton.setAttribute("aria-pressed", "true");
    }

    if (!isCorrect) return;

    const explanation = element("mission-explanation");
    explanation.hidden = false;
    if (completedMissions.has(mission.id)) {
      feedbackElement.textContent = `✓ Mission already complete. Replay is welcome; XP is awarded only once. ${feedback}`;
      return;
    }

    completedMissions.add(mission.id);
    saveProgress();
    renderMissionList();
    renderProgress();
    renderSkillConstellation();
    renderFinalAchievement();
    feedbackElement.textContent = `✓ Mission complete. You earned 100 XP and revealed a constellation card. ${feedback}`;
  }

  function addChoiceButtons(container, options, onChoose) {
    const choices = makeElement("div", "choice-grid");
    options.forEach(option => {
      const button = makeButton(option, "choice-button", () => onChoose(option, button));
      choices.appendChild(button);
    });
    container.appendChild(choices);
  }

  function addCheckButton(container, label, check) {
    container.appendChild(makeButton(label, "space-button primary mission-action", check));
  }

  function renderChoiceMission(mission, controls) {
    addChoiceButtons(controls, mission.options, (choice, button) => {
      markAnswer(mission, choice === mission.answer, mission.explanation, button);
    });
  }

  function renderClassificationMission(mission, controls) {
    const selects = [];
    mission.rows.forEach(row => {
      const label = makeElement("label", "pH-row");
      label.htmlFor = `classification-${row.id}`;
      label.appendChild(makeElement("strong", "", row.label));
      const select = makeElement("select");
      select.id = `classification-${row.id}`;
      select.setAttribute("aria-label", `Classification for ${row.label}`);
      [["", "Choose classification"], ["Acidic", "Acidic"], ["Neutral", "Neutral"], ["Basic", "Basic"]].forEach(([value, text]) => {
        const option = makeElement("option", "", text);
        option.value = value;
        select.appendChild(option);
      });
      const indicator = makeElement("output", "ph-indicator", "Unclassified");
      indicator.setAttribute("data-kind", "unset");
      select.addEventListener("change", () => {
        const classification = select.value || "Unclassified";
        indicator.textContent = classification;
        indicator.setAttribute("data-kind", classification.toLowerCase());
      });
      label.append(select, indicator);
      controls.appendChild(label);
      selects.push({ select, answer: row.answer });
    });
    addCheckButton(controls, "Check classifications", () => {
      if (selects.some(item => item.select.value === "")) {
        element("mission-feedback").textContent = "Choose a classification for each pH value, then check again.";
        return;
      }
      const correct = selects.every(item => item.select.value === item.answer);
      markAnswer(mission, correct, mission.explanation);
    });
  }

  function makeWavePath(svgPath, frequency) {
    const points = [];
    for (let x = 0; x <= 640; x += 8) {
      const y = 39 + Math.sin((x / 640) * Math.PI * 2 * frequency * 0.8) * 23;
      points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
    }
    svgPath.setAttribute("d", points.join(" "));
  }

  function renderWaveMission(mission, controls) {
    const wave = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    wave.setAttribute("viewBox", "0 0 640 78");
    wave.setAttribute("class", "wave-visual");
    wave.setAttribute("role", "img");
    wave.setAttribute("aria-label", "Animated wave changing with the selected frequency");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "wave-path");
    wave.appendChild(path);
    controls.appendChild(wave);

    const frequency = addLabeledRange(controls, "wave-frequency", "Signal frequency", 1, 10, 1, 3, value => `${value} Hz`);
    const formula = makeElement("output", "live-formula");
    const update = () => {
      const value = Number(frequency.input.value);
      const speed = value * mission.wavelength;
      updateReadout(frequency, number => `${number} Hz`);
      formula.textContent = `v = ${value} Hz × ${mission.wavelength} m = ${speed} m/s`;
      makeWavePath(path, value);
    };
    frequency.input.addEventListener("input", update);
    controls.appendChild(formula);
    addCheckButton(controls, "Check wave speed", () => {
      markAnswer(mission, Number(frequency.input.value) === mission.answer, mission.explanation);
    });
    update();
  }

  function renderEnergyMission(mission, controls) {
    const row = makeElement("div", "control-row");
    const mass = addLabeledRange(row, "energy-mass", "Mass", 1, 5, 1, 1, value => `${value} kg`);
    const velocity = addLabeledRange(row, "energy-velocity", "Velocity", 1, 8, 1, 2, value => `${value} m/s`);
    const formula = makeElement("output", "live-formula");
    const update = () => {
      const massValue = Number(mass.input.value);
      const velocityValue = Number(velocity.input.value);
      updateReadout(mass, value => `${value} kg`);
      updateReadout(velocity, value => `${value} m/s`);
      formula.textContent = `E = ½ × ${massValue} × ${velocityValue}² = ${(0.5 * massValue * velocityValue ** 2).toFixed(1)} J`;
    };
    mass.input.addEventListener("input", update);
    velocity.input.addEventListener("input", update);
    controls.append(row, formula);
    addCheckButton(controls, "Check kinetic energy", () => {
      const isCorrect = Number(mass.input.value) === mission.answer.mass &&
        Number(velocity.input.value) === mission.answer.velocity;
      markAnswer(mission, isCorrect, mission.explanation);
    });
    update();
  }

  function renderDilutionMission(mission, controls) {
    const volume = addLabeledRange(controls, "solution-volume", "Final volume", 100, 300, 25, 150, value => `${value} mL`);
    const formula = makeElement("output", "live-formula");
    const update = () => {
      const value = Number(volume.input.value);
      updateReadout(volume, amount => `${amount} mL`);
      formula.textContent = `Initial: ${mission.soluteMass} g ÷ ${mission.initialVolume} mL = ${(mission.soluteMass / mission.initialVolume).toFixed(2)} g/mL · Final: ${mission.soluteMass} g ÷ ${value} mL = ${(mission.soluteMass / value).toFixed(3)} g/mL`;
    };
    volume.input.addEventListener("input", update);
    controls.appendChild(formula);
    addCheckButton(controls, "Check concentration", () => {
      const concentration = mission.soluteMass / Number(volume.input.value);
      const targetVolume = Number(volume.input.value) === mission.finalVolume;
      markAnswer(mission, targetVolume && Math.abs(concentration - mission.answer) < 0.0001, mission.explanation);
    });
    update();
  }

  function renderLogicMission(mission, controls) {
    const premises = makeElement("div", "premise-cards");
    const premiseButtons = mission.premises.map(statement => {
      const button = makeButton(statement, "premise-card", () => {
        const pressed = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", String(pressed));
      });
      button.setAttribute("aria-pressed", "false");
      premises.appendChild(button);
      return button;
    });
    controls.appendChild(premises);
    const choices = mission.answer ? [mission.answer, "No, that conclusion does not follow."] : [];
    addChoiceButtons(controls, choices, (choice, button) => {
      if (premiseButtons.some(premise => premise.getAttribute("aria-pressed") !== "true")) {
        element("mission-feedback").textContent = "Select both statement cards first, then test the conclusion.";
        return;
      }
      markAnswer(mission, choice === mission.answer, mission.explanation, button);
    });
  }

  function playSoftTick() {
    if (!rhythmAudioContext) return;
    const oscillator = rhythmAudioContext.createOscillator();
    const gain = rhythmAudioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 620;
    gain.gain.setValueAtTime(0.0001, rhythmAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, rhythmAudioContext.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, rhythmAudioContext.currentTime + 0.06);
    oscillator.connect(gain);
    gain.connect(rhythmAudioContext.destination);
    oscillator.start();
    oscillator.stop(rhythmAudioContext.currentTime + 0.065);
  }

  function stopRhythmPreview(status) {
    if (rhythmInterval !== null) window.clearInterval(rhythmInterval);
    if (rhythmTimeout !== null) window.clearTimeout(rhythmTimeout);
    rhythmInterval = null;
    rhythmTimeout = null;
    const statusElement = element("rhythm-preview-status");
    if (statusElement && status) statusElement.textContent = status;
  }

  window.addEventListener("pagehide", () => stopRhythmPreview(""));

  function renderRhythmMission(mission, controls) {
    const bpm = addLabeledRange(controls, "metronome-bpm", "Tempo", 60, 180, 1, 90, value => `${value} BPM`);
    const rhythmDisplay = makeElement("div", "rhythm-display");
    const light = makeElement("span", "metronome-light is-pulsing");
    light.setAttribute("aria-hidden", "true");
    const beatCount = makeElement("strong", "control-readout", "Preview is ready");
    beatCount.id = "rhythm-beat-count";
    rhythmDisplay.append(light, beatCount);
    controls.appendChild(rhythmDisplay);

    const formula = makeElement("output", "live-formula");
    const update = () => {
      const value = Number(bpm.input.value);
      updateReadout(bpm, number => `${number} BPM`);
      light.style.setProperty("--beat-duration", `${60 / value}s`);
      formula.textContent = `${value} beats/min × 0.5 min = ${value * 0.5} beats in 30 seconds`;
      beatCount.textContent = "Preview is ready";
    };
    bpm.input.addEventListener("input", () => {
      stopRhythmPreview("Tempo changed. Start the preview again when ready.");
      update();
    });
    controls.appendChild(formula);

    const soundLabel = makeElement("label", "toggle-control");
    const sound = makeElement("input");
    sound.type = "checkbox";
    sound.id = "metronome-sound";
    soundLabel.append(sound, makeElement("span", "", "Enable soft original tone (off by default)"));
    controls.appendChild(soundLabel);

    const previewStatus = makeElement("p", "mission-feedback");
    previewStatus.id = "rhythm-preview-status";
    controls.appendChild(previewStatus);
    const previewButton = makeButton("Play 30-second visual preview", "space-button secondary", async () => {
      if (rhythmInterval !== null) {
        stopRhythmPreview("Preview stopped.");
        previewButton.textContent = "Play 30-second visual preview";
        return;
      }

      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (sound.checked && !AudioContextConstructor) {
        previewStatus.textContent = "Audio is not available in this browser. The visual pulse and calculation still work.";
        return;
      }
      if (sound.checked) {
        try {
          if (!rhythmAudioContext || rhythmAudioContext.state === "closed") {
            rhythmAudioContext = new AudioContextConstructor();
          }
          if (rhythmAudioContext.state === "suspended") await rhythmAudioContext.resume();
        } catch (error) {
          previewStatus.textContent = "Audio could not start. Turn sound off to use the visual preview.";
          return;
        }
      }

      const tempo = Number(bpm.input.value);
      const interval = 60000 / tempo;
      const totalBeats = tempo / 2;
      let playedBeats = 0;
      previewButton.textContent = "Stop preview";
      previewStatus.textContent = sound.checked ? "Preview playing with sound enabled." : "Visual preview playing · sound is off.";
      beatCount.textContent = "Beat 0";
      const tick = () => {
        playedBeats += 1;
        beatCount.textContent = `Beat ${Math.min(playedBeats, totalBeats)} of ${totalBeats}`;
        if (sound.checked) playSoftTick();
        if (playedBeats >= totalBeats) {
          stopRhythmPreview("30-second preview complete.");
          previewButton.textContent = "Play 30-second visual preview";
        }
      };
      tick();
      rhythmInterval = window.setInterval(tick, interval);
      rhythmTimeout = window.setTimeout(() => {
        stopRhythmPreview("30-second preview complete.");
        previewButton.textContent = "Play 30-second visual preview";
      }, 30000);
    });
    controls.appendChild(previewButton);
    addCheckButton(controls, "Check beat count", () => {
      markAnswer(mission, Number(bpm.input.value) === mission.answer, mission.explanation);
    });
    update();
  }

  function renderSymmetryMission(mission, controls) {
    const shapeStage = makeElement("div", "shape-stage");
    const square = makeElement("span", "shape-square");
    square.setAttribute("aria-hidden", "true");
    shapeStage.appendChild(square);
    controls.appendChild(shapeStage);

    const angle = addLabeledRange(controls, "square-angle", "Rotate the square", 0, 180, 15, 45, value => `${value}°`);
    const reflectionLabel = makeElement("label", "toggle-control");
    const reflection = makeElement("input");
    reflection.type = "checkbox";
    reflection.id = "square-reflection";
    reflectionLabel.append(reflection, makeElement("span", "", "Compare with a reflection"));
    controls.appendChild(reflectionLabel);

    const update = () => {
      const degrees = Number(angle.input.value);
      updateReadout(angle, value => `${value}°`);
      square.style.transform = `rotate(${degrees}deg) scaleX(${reflection.checked ? -1 : 1})`;
      square.classList.toggle("is-reflected", reflection.checked);
    };
    angle.input.addEventListener("input", update);
    reflection.addEventListener("change", update);
    addCheckButton(controls, "Check quarter-turn symmetry", () => {
      markAnswer(mission, Number(angle.input.value) === mission.answer, mission.explanation);
    });
    update();
  }

  function renderMatrixMission(mission, controls) {
    const table = makeElement("table", "matrix-table");
    const caption = makeElement("caption", "", "Fictional points earned by Khadija");
    caption.className = "section-kicker";
    const header = document.createElement("thead");
    const headerRow = document.createElement("tr");
    ["Your choice", "Other team: cooperate", "Other team: declines"].forEach(text => {
      headerRow.appendChild(makeElement("th", "", text));
    });
    header.appendChild(headerRow);
    const body = document.createElement("tbody");
    [["Joint plan", "4 points", "0 points"], ["Independent plan", "2 points", "3 points"]].forEach(values => {
      const row = document.createElement("tr");
      values.forEach((value, index) => row.appendChild(makeElement(index === 0 ? "th" : "td", "", value)));
      body.appendChild(row);
    });
    table.append(caption, header, body);
    controls.appendChild(table);

    const chance = addLabeledRange(controls, "cooperation-chance", "Estimated chance the other team cooperates", 0, 100, 5, mission.cooperationChance, value => `${value}%`);
    const formula = makeElement("output", "live-formula");
    const update = () => {
      const probability = Number(chance.input.value) / 100;
      const joint = 4 * probability;
      const independent = 2 * probability + 3 * (1 - probability);
      updateReadout(chance, value => `${value}%`);
      formula.textContent = `Expected points · Joint plan: ${joint.toFixed(2)} · Independent plan: ${independent.toFixed(2)}`;
    };
    chance.input.addEventListener("input", update);
    controls.appendChild(formula);
    addChoiceButtons(controls, mission.options, (choice, button) => {
      const probability = Number(chance.input.value) / 100;
      const joint = 4 * probability;
      const independent = 2 * probability + 3 * (1 - probability);
      const isTie = Math.abs(joint - independent) < 0.0001;
      const correct = isTie || (joint > independent ? choice === "Joint plan" : choice === "Independent plan");
      markAnswer(mission, correct, `${mission.explanation} At the selected chance, the expectations are ${joint.toFixed(2)} and ${independent.toFixed(2)} points.`, button);
    });
    update();
  }

  function renderGrowthMission(mission, controls) {
    const growth = addLabeledRange(controls, "growth-level", "Growth steps", 0, 5, 1, 1, value => `${value} steps`);
    const visual = makeElement("div", "growth-visual");
    const rings = makeElement("div", "growth-rings");
    for (let layer = 0; layer < 5; layer += 1) {
      const ring = makeElement("span");
      ring.style.setProperty("--layer", String(layer));
      rings.appendChild(ring);
    }
    visual.appendChild(rings);
    controls.appendChild(visual);
    const formula = makeElement("output", "live-formula");
    const update = () => {
      const steps = Number(growth.input.value);
      updateReadout(growth, value => `${value} steps`);
      formula.textContent = `Illustration: 1 × 3^${steps} = ${3 ** steps} units`;
    };
    growth.input.addEventListener("input", update);
    controls.appendChild(formula);
    addCheckButton(controls, "Check the three-step result", () => {
      markAnswer(mission, Number(growth.input.value) === mission.answer, mission.explanation);
    });
    update();
  }

  function renderMission() {
    const workspace = element("mission-workspace");
    workspace.replaceChildren();
    const mission = getCurrentMission();
    if (!mission) return;

    const globalNumber = gameData.missions.indexOf(mission) + 1;
    const card = makeElement("article", "mission-card");
    const meta = makeElement("div", "mission-meta");
    meta.append(
      makeElement("span", "", `MISSION ${String(globalNumber).padStart(2, "0")} · ${gameData.dimensions[mission.dimension].label.toUpperCase()}`),
      makeElement("span", "mission-universe", `Story inspiration · ${mission.universe}`)
    );
    card.appendChild(meta);
    card.appendChild(makeElement("span", "mission-symbol", mission.symbol));
    card.appendChild(makeElement("h3", "", mission.title));
    card.appendChild(makeElement("p", "mission-prompt", mission.prompt));
    const storyNote = makeElement("p", "mission-fiction", "Story title is a creative prompt. The model and explanation below are educational; fictional plot rules are not presented as real science.");
    card.appendChild(storyNote);

    const controls = makeElement("div", "mission-controls");
    const feedback = makeElement("p", "mission-feedback");
    feedback.id = "mission-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    const explanation = makeElement("p", "mission-explanation", mission.explanation);
    explanation.id = "mission-explanation";
    explanation.hidden = true;

    switch (mission.kind) {
      case "choice":
        renderChoiceMission(mission, controls);
        break;
      case "classification":
        renderClassificationMission(mission, controls);
        break;
      case "wave":
        renderWaveMission(mission, controls);
        break;
      case "energy":
        renderEnergyMission(mission, controls);
        break;
      case "dilution":
        renderDilutionMission(mission, controls);
        break;
      case "logic":
        renderLogicMission(mission, controls);
        break;
      case "rhythm":
        renderRhythmMission(mission, controls);
        break;
      case "symmetry":
        renderSymmetryMission(mission, controls);
        break;
      case "matrix":
        renderMatrixMission(mission, controls);
        break;
      case "growth":
        renderGrowthMission(mission, controls);
        break;
      default:
        feedback.textContent = "This mission is not available yet. Try another mission.";
    }

    card.append(controls, feedback, createHint(mission), explanation);
    workspace.appendChild(card);
    if (completedMissions.has(mission.id)) {
      feedback.className = "mission-feedback";
      feedback.textContent = "✓ Previously completed. Replay this mission for practice; it will not award duplicate XP.";
    }
  }

  function rankForExperience(experience) {
    if (experience >= 1100) return "Multiverse Legend";
    if (experience >= 900) return "Dimension Master";
    if (experience >= 600) return "Scientific Thinker";
    if (experience >= 300) return "Pattern Seeker";
    return "Curious Explorer";
  }

  function renderProgress() {
    const experience = completedMissions.size * 100;
    const progressPercent = (experience / 1100) * 100;
    element("xp-total").textContent = String(experience);
    element("mission-total").textContent = `${completedMissions.size} / ${totalMissions}`;
    element("rank-name").textContent = rankForExperience(experience);
    element("xp-caption").textContent = `${experience} / 1100 XP`;
    element("xp-bar").setAttribute("aria-valuenow", String(experience));
    element("xp-fill").style.width = `${progressPercent}%`;

    const badges = [
      { title: "Curious Explorer", threshold: 0 },
      { title: "Pattern Seeker", threshold: 300 },
      { title: "Scientific Thinker", threshold: 600 },
      { title: "Dimension Master", threshold: 900 },
      { title: "Multiverse Legend", threshold: 1100 }
    ];
    const badgeContainer = element("rank-badges");
    badgeContainer.replaceChildren();
    badges.forEach(badge => {
      const earned = experience >= badge.threshold;
      badgeContainer.appendChild(makeElement("span", `rank-badge${earned ? " earned" : ""}`, `${earned ? "✓ Earned" : "Locked"} · ${badge.title}`));
    });
  }

  function renderSkillConstellation() {
    const constellation = element("skill-constellation");
    constellation.replaceChildren();
    gameData.skillCards.forEach(cardData => {
      const unlocked = completedMissions.has(cardData.missionId);
      const card = makeElement("article", `skill-card${unlocked ? " is-unlocked" : " is-locked"}`);
      const mission = missionById.get(cardData.missionId);
      const status = unlocked ? "✦ Constellation revealed" : `Locked · Complete “${mission.title}”`;
      card.append(
        makeElement("span", "skill-status", status),
        makeElement("h3", "", cardData.title),
        makeElement("p", "", unlocked ? cardData.detail : "Complete its mission to reveal this learning note.")
      );
      if (unlocked) {
        const link = makeElement("a", "", cardData.linkText);
        link.href = cardData.href;
        card.appendChild(link);
      }
      constellation.appendChild(card);
    });
  }

  function renderFinalAchievement() {
    const complete = completedMissions.size === totalMissions;
    const achievement = element("final-achievement");
    achievement.hidden = !complete;
    if (!complete) return;

    const stats = element("final-stats");
    stats.replaceChildren();
    [
      `${completedMissions.size} / ${totalMissions} missions`,
      `${completedMissions.size * 100} XP`,
      `${gameData.skillCards.filter(card => completedMissions.has(card.missionId)).length} learning cards revealed`,
      rankForExperience(completedMissions.size * 100)
    ].forEach(text => stats.appendChild(makeElement("span", "", text)));
  }

  function renderAll() {
    renderDimensionPicker();
    renderMissionList();
    renderMission();
    renderProgress();
    renderSkillConstellation();
    renderFinalAchievement();
  }

  function setupDialogs() {
    document.querySelectorAll("[data-open-dialog]").forEach(button => {
      button.addEventListener("click", () => {
        const dialog = element(button.dataset.openDialog);
        if (dialog && typeof dialog.showModal === "function") dialog.showModal();
      });
    });
    document.querySelectorAll(".game-dialog").forEach(dialog => {
      const closeButton = dialog.querySelector(".dialog-close");
      if (closeButton) closeButton.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
      });
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        document.querySelectorAll(".game-dialog[open]").forEach(dialog => dialog.close());
      }
    });

    const resetDialog = element("reset-dialog");
    element("reset-progress").addEventListener("click", () => resetDialog.showModal());
    element("cancel-reset").addEventListener("click", () => resetDialog.close());
    element("confirm-reset").addEventListener("click", () => {
      stopRhythmPreview("");
      completedMissions.clear();
      try {
        window.localStorage.removeItem(storageKey);
        setStorageMessage("Progress reset. This browser is ready for a fresh exploration.");
      } catch (error) {
        setStorageMessage("Progress reset for this visit, but the browser could not clear its saved copy.");
      }
      resetDialog.close();
      const firstMission = gameData.missions[0];
      selectedDimension = firstMission.dimension;
      selectedMissionId = firstMission.id;
      renderAll();
    });
  }

  function renderMatch(index) {
    const match = gameData.matches[index];
    element("match-story").textContent = match.story;
    element("match-concept").textContent = match.concept;
    element("match-interest").textContent = match.interest;
    element("match-explanation").textContent = match.explanation;
  }

  function setupMatchGenerator() {
    const card = element("match-card");
    element("generate-match").addEventListener("click", () => {
      let nextIndex = Math.floor(Math.random() * gameData.matches.length);
      if (gameData.matches.length > 1 && nextIndex === matchIndex) {
        nextIndex = (nextIndex + 1) % gameData.matches.length;
      }
      matchIndex = nextIndex;
      card.classList.remove("is-spinning");
      window.requestAnimationFrame(() => card.classList.add("is-spinning"));
      window.setTimeout(() => card.classList.remove("is-spinning"), 500);
      renderMatch(matchIndex);
    });
  }

  if (!Array.isArray(gameData.missions) || gameData.missions.length !== 11) {
    setStorageMessage("Mission data did not load correctly. Refresh the page before continuing.");
    return;
  }

  loadProgress();
  const firstMission = gameData.missions[0];
  selectedMissionId = firstMission.id;
  const selectedCompletedMission = gameData.missions.find(mission => completedMissions.has(mission.id));
  if (selectedCompletedMission) {
    selectedDimension = selectedCompletedMission.dimension;
    selectedMissionId = selectedCompletedMission.id;
  }
  renderAll();
  setupDialogs();
  setupMatchGenerator();
  matchIndex = 0;
  renderMatch(matchIndex);
});
