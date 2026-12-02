const gameData = {
  dimensions: {
    mathematics: { label: "Mathematics Dimension", symbol: "∑", introduction: "Patterns, proof, strategy, and the shapes hidden in stories." },
    physics: { label: "Physics Dimension", symbol: "◉", introduction: "Waves, motion, and the limits of a fictional universe." },
    chemistry: { label: "Chemistry Dimension", symbol: "⚗", introduction: "Everyday chemistry through safe, symbolic experiments." }
  },
  missions: [
    {
      id: "gravity-of-time",
      dimension: "physics",
      title: "The Gravity of Time",
      universe: "Interstellar",
      symbol: "◷",
      kind: "choice",
      prompt: "Use the film's stated fictional comparison: 1 hour on the planet corresponds to 7 years elsewhere. In that story premise, how many years correspond to 2 hours?",
      hint: "Double the story's 7-year comparison: 2 × 7.",
      explanation: "Within the film's fictional premise, 2 × 7 = 14 years. This is a story-based ratio, not a general real-world formula for gravitational time dilation.",
      options: ["7 years", "14 years", "21 years"],
      answer: "14 years"
    },
    {
      id: "chemistry-laboratory",
      dimension: "chemistry",
      title: "The Chemistry Laboratory",
      universe: "Breaking Bad",
      symbol: "pH",
      kind: "classification",
      prompt: "Classify each pH value using the standard introductory scale. This is a safe, symbolic learning activity; no chemicals are used.",
      hint: "Below 7 is acidic, 7 is neutral, and above 7 is basic.",
      explanation: "On the usual introductory pH scale, pH 3 is acidic, pH 7 is neutral, and pH 10 is basic.",
      rows: [
        { id: "ph3", label: "pH 3", answer: "Acidic" },
        { id: "ph7", label: "pH 7", answer: "Neutral" },
        { id: "ph10", label: "pH 10", answer: "Basic" }
      ]
    },
    {
      id: "mathematics-of-strategy",
      dimension: "mathematics",
      title: "The Mathematics of Strategy",
      universe: "Game of Thrones",
      symbol: "⅗",
      kind: "choice",
      prompt: "A strategy map has 3 gold tokens and 2 silver tokens. If every token is equally likely to be selected, what is the probability of drawing gold?",
      hint: "There are 5 tokens altogether. Probability is favourable outcomes divided by total outcomes.",
      explanation: "There are 3 gold tokens out of 5 total, so the probability is 3/5 = 0.6 = 60%.",
      options: ["3/5 (60%)", "2/5 (40%)", "3/2 (150%)"],
      answer: "3/5 (60%)"
    },
    {
      id: "signals-across-dimensions",
      dimension: "physics",
      title: "Signals Across Dimensions",
      universe: "Stranger Things",
      symbol: "〰",
      kind: "wave",
      prompt: "Set the signal frequency to 5 Hz. If its wavelength is 2 m, calculate wave speed with v = f × wavelength.",
      hint: "Multiply the frequency in hertz by the wavelength in metres.",
      explanation: "v = 5 Hz × 2 m = 10 m/s. This is the basic wave-speed relationship for the quantities shown.",
      wavelength: 2,
      answer: 5
    },
    {
      id: "energy-challenge",
      dimension: "physics",
      title: "The Energy Challenge",
      universe: "Avengers",
      symbol: "½mv²",
      kind: "energy",
      prompt: "Adjust the controls to mass 2 kg and speed 4 m/s, then check kinetic energy using E = ½mv².",
      hint: "Square the speed first: 4² = 16. Then calculate one half of 2 × 16.",
      explanation: "E = ½ × 2 kg × (4 m/s)² = 16 J. The square applies to velocity, not mass.",
      answer: { mass: 2, velocity: 4 }
    },
    {
      id: "potions-classroom",
      dimension: "chemistry",
      title: "The Potions Classroom",
      universe: "Harry Potter",
      symbol: "C₁V₁",
      kind: "dilution",
      prompt: "Imagine a harmless educational solution containing 10 g of dissolved material in 100 mL. Adjust the final volume to 200 mL. What is the resulting concentration?",
      hint: "The amount of dissolved material stays 10 g. Divide 10 g by the final volume in mL.",
      explanation: "After dilution, concentration = 10 g ÷ 200 mL = 0.05 g/mL. This is a symbolic calculation, not a laboratory procedure.",
      initialVolume: 100,
      finalVolume: 200,
      soluteMass: 10,
      answer: 0.05
    },
    {
      id: "logic-room",
      dimension: "mathematics",
      title: "The Logic Room",
      universe: "12 Angry Men",
      symbol: "∴",
      kind: "logic",
      prompt: "Select both premises, then decide whether the conclusion follows.",
      hint: "A square is in the set of rectangles, and every rectangle has four sides. Follow the chain.",
      explanation: "If all squares are rectangles and all rectangles have four sides, then all squares have four sides. This is a valid deductive conclusion.",
      premises: ["All squares are rectangles.", "All rectangles have four sides."],
      answer: "Yes, all squares have four sides."
    },
    {
      id: "mathematics-of-rhythm",
      dimension: "mathematics",
      title: "The Mathematics of Rhythm",
      universe: "Whiplash",
      symbol: "♩",
      kind: "rhythm",
      prompt: "Set the metronome to 120 beats per minute. How many beats occur in 30 seconds?",
      hint: "Thirty seconds is half a minute. At 120 beats per minute, count half of 120.",
      explanation: "120 beats/minute × 0.5 minute = 60 beats. The visual pulse works without sound; optional original tones are off until enabled.",
      answer: 120
    },
    {
      id: "geometry-of-illusion",
      dimension: "mathematics",
      title: "The Geometry of Illusion",
      universe: "The Prestige",
      symbol: "◇",
      kind: "symmetry",
      prompt: "Rotate the square by a quarter-turn (90°). Which property explains why its outline maps onto itself?",
      hint: "A square has four equal sides and four matching corners. Consider how many equal turns return it to the same outline.",
      explanation: "A square has four-fold rotational symmetry: a 90° turn maps the square onto itself. Transforming the shape preserves its geometry, even when perspective can make a drawing look different.",
      answer: 90
    },
    {
      id: "strategy-paradox",
      dimension: "mathematics",
      title: "The Strategy Paradox",
      universe: "The Dark Knight",
      symbol: "↔",
      kind: "matrix",
      prompt: "In this fictional payoff model, a joint plan earns you 4 points if the other team cooperates and 0 otherwise. An independent plan earns 2 points if they cooperate and 3 otherwise. Set the estimated chance of cooperation, compare expected rewards, and choose the better strategy.",
      hint: "At a 75% cooperation chance: joint plan = 4 × 0.75; independent plan = 2 × 0.75 + 3 × 0.25.",
      explanation: "Expected rewards are calculated from the displayed fictional payoffs. Choose the action with the larger expectation; this is a simplified model, not advice about real people.",
      cooperationChance: 75,
      options: ["Joint plan", "Independent plan"]
    },
    {
      id: "layers-of-the-mind",
      dimension: "mathematics",
      title: "Layers of the Mind",
      universe: "Inception",
      symbol: "3ⁿ",
      kind: "growth",
      prompt: "Set the educational illustration to 3 levels. Starting with 1 and multiplying by 3 at each level, how many units are there after 3 steps?",
      hint: "Calculate 1 × 3 × 3 × 3, or 3³.",
      explanation: "The model gives 1 × 3³ = 27 after three steps. This is an exponential-growth illustration, not a rule about time or dream layers in the film.",
      answer: 3
    }
  ],
  skillCards: [
    { id: "ada-math", title: "Mathematics at ADA University", detail: "A freshman Mathematics student exploring patterns, science, and the connections between subjects.", href: "about.html", missionId: "gravity-of-time", linkText: "About Khadija" },
    { id: "math-reasoning", title: "Mathematics & analytical reasoning", detail: "Building confidence with patterns, logic, probability, and step-by-step problem solving.", href: "about.html", missionId: "mathematics-of-strategy", linkText: "Academic interests" },
    { id: "physics-astronomy", title: "Physics & astronomy", detail: "Curiosity about time, motion, waves, and how physical models describe the world.", href: "about.html", missionId: "gravity-of-time", linkText: "About Khadija" },
    { id: "wave-physics", title: "Waves & physical models", detail: "Exploring how frequency and wavelength connect in a simple wave-speed model.", href: "about.html", missionId: "signals-across-dimensions", linkText: "About Khadija" },
    { id: "chemistry-reactions", title: "Chemistry & transformations", detail: "Interested in matter, reactions, and the ways materials change.", href: "about.html", missionId: "chemistry-laboratory", linkText: "Academic interests" },
    { id: "chemistry-concentration", title: "Concentration & dilution", detail: "Practising a simple concentration calculation while keeping examples safe and symbolic.", href: "about.html", missionId: "potions-classroom", linkText: "Academic interests" },
    { id: "logic-gates", title: "Logic Gates project", detail: "A hands-on exploration of AND, OR, and NOT gates and their connection to Boolean logic.", href: "projects.html", missionId: "logic-room", linkText: "View projects" },
    { id: "robotics", title: "Robotics project", detail: "Working on a LEGO Mindstorms EV3 line-following program, adjusting JavaScript, and participating in testing.", href: "projects.html", missionId: "energy-challenge", linkText: "View projects" },
    { id: "kinetic-energy", title: "Motion & mathematical models", detail: "Using a simple equation to connect an object's mass and speed with its kinetic energy.", href: "about.html", missionId: "energy-challenge", linkText: "Academic interests" },
    { id: "cinema-storytelling", title: "Cinema & storytelling", detail: "Enjoying films and series for their characters, imaginative worlds, and different perspectives.", href: "memories.html", missionId: "mathematics-of-rhythm", linkText: "University memories" },
    { id: "minecraft-geometry", title: "Minecraft & geometry", detail: "Connecting creative building with symmetry, spatial reasoning, planning, and problem solving.", href: "about.html", missionId: "geometry-of-illusion", linkText: "About Khadija" },
    { id: "hour-of-code", title: "Hour of Code project", detail: "A project entry is included; its exact activity, concepts, personal contribution, and takeaway still need confirmation.", href: "projects.html", missionId: "layers-of-the-mind", linkText: "View projects" },
    { id: "web-development", title: "Website development", detail: "Developing this static site with HTML, CSS, JavaScript, GitHub, and AI assistance.", href: "projects.html", missionId: "layers-of-the-mind", linkText: "View projects" },
    { id: "learning-goals", title: "Learning goals", detail: "Continue learning across mathematics, science, programming, and practical projects—one question at a time.", href: "about.html", missionId: "layers-of-the-mind", linkText: "About Khadija" }
  ],
  matches: [
    { story: "Interstellar", concept: "Gravitational time dilation", interest: "Physics & astronomy", explanation: "A film's imagined time difference can lead into questions about how gravity and time are described in real physics." },
    { story: "Breaking Bad", concept: "Acids and bases", interest: "Chemistry", explanation: "The series features chemistry as a story element; the pH activity here is a separate, safe classroom model." },
    { story: "Minecraft", concept: "Symmetry and geometry", interest: "Creative building", explanation: "Planning a build connects spatial reasoning with shapes, reflection, and repeated patterns." },
    { story: "The Dark Knight", concept: "Expected value", interest: "Mathematical decision models", explanation: "A fictional choice can be represented with payoffs and probabilities—while real decisions are much more complex." },
    { story: "Stranger Things", concept: "Frequency and wavelength", interest: "Physics", explanation: "A fictional signal opens a path to the real relationship between wave speed, frequency, and wavelength." }
  ]
};
