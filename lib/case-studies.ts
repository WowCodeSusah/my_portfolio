// One entry per project that has a "Learn more" page. The key must match the project's slug in
// lib/projects.ts. Adding an entry here is all it takes: the card gets its "Learn more" link and
// the page is built from whatever you fill in.
//
// Required: facts, overview.
// Optional (leave out what doesn't apply, and its section simply disappears from the page):
//   liveUrl, architecture, decisions, built, lessons
//
// Smallest possible entry:
//   mygame: {
//     facts: [{ label: "My role", value: "Solo developer" }],
//     overview: ["What it is and what you did."],
//   },

export type StackNode = { name: string; role: string; note: string };

export type CaseStudy = {
  liveUrl?: string; // adds the live preview, "Visit live site" button and a "Live demo" link on the card
  layout?: "standard"; // every page uses the centered, animated Moringa style unless you set this
  facts: { label: string; value: string }[];
  overview: string[];
  architecture?: StackNode[]; // any number of parts, in order. Names should match lib/skills.ts for colors
  decisions?: { title: string; body: string }[];
  built?: string[];
  lessons?: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  moringa: {
    // Replace with the real address of the live site
    liveUrl: "https://new-test-git-main-wowcodesusahs-projects.vercel.app/",
    facts: [
      { label: "My role", value: "Team lead" },
      { label: "Team", value: "13 people" },
      { label: "Timeline", value: "Feb 2024 to Jun 2024" },
      { label: "Status", value: "Completed" },
    ],
    overview: [
      "The Moringa website is a concept production line website designed for both web and mobile. I led the group that built it. We mostly split the work equally amongst the team focusing on the frontend development.",
      "It isn't complete. Some core functionality is still incomplete, and I've kept it in my portfolio on purpose: it shows my progress as a developer.",
    ],
    architecture: [
      {
        name: "React",
        role: "Front end",
        note: "The interface people use, built with both web and mobile screens in mind.",
      },
      {
        name: "FastAPI",
        role: "Back end",
        note: "The API layer the interface talks to. The backend controls all the data like weight and how far the production is going.",
      },
      {
        name: "PostgreSQL",
        role: "Database",
        note: "Stores the data for everything in the application. Like how much moringa are in shipment, production, and drying",
      },
      {
        name: "Firebase",
        role: "Login",
        note: "Handles user login.",
      },
    ],
    decisions: [
      {
        title: "Firebase for login",
        body: "User login is handled by Firebase. Firebase was chosen because it was faster than building authentication ourselves and is more secure.",
      },
      {
        title: "PostgreSQL for storage",
        body: "All of the application's data lives in PostgreSQL. Entered from production and ends with shipment.",
      },
      {
        title: "FastAPI for the back end",
        body: "All api calls are using fastAPI this was mostly chosen due to ease of use and automatic documentation.",
      },
    ],
    built: [
      "User login through Firebase",
      "Data storage in PostgreSQL",
      "Logging moringa progress/ production",
      "Shipment confirmation and signing",
      "React Native mobile application for shipment"
    ],
    lessons: [
      "I should have focused more heavily on the group's work than my own. There were many instances where the group wasn't working as required by the project plan so I needed to step in to tell them what to do which was ineffective.",
      "A better structure for the work being done would have been better for example using scrum boards or any simple team planner would have been so much better",
      "Lastly I should have trusted my team more instead of trying to do everything myself, having a team is the whole point, and I should have trusted them more."
    ],
  },

  // ---- Templates: facts in [brackets] are for you to fill in. Everything else is drawn from each project's card. ----

  ChefCHoice: {
    // Add liveUrl: "https://..." once the site is hosted. The live preview, button and card link all appear
    facts: [
      { label: "My role", value: "[Your role]" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "Concept" },
    ],
    overview: [
      "Chef's Choice is a website concept for a clean food delivery system. It is a standard HTML site built around video and picture displays that show off the food.",
      "I built it with plain HTML, CSS and JavaScript, with menus that react as you use them.",
    ],
    architecture: [
      {
        name: "HTML",
        role: "Structure",
        note: "The pages and content, including the video and picture displays.",
      },
      {
        name: "CSS",
        role: "Styling",
        note: "The layout and look of the site, so the food imagery stays front and center.",
      },
      {
        name: "JavaScript",
        role: "Interaction",
        note: "Powers the reactive menus that respond as people use the site.",
      },
    ],
    decisions: [
      {
        title: "Plain HTML, CSS and JavaScript",
        body: "The site is built without a framework, which keeps it simple and focuses on the fundamentals of the web.",
      },
      {
        title: "Visuals first",
        body: "Video and pictures take the lead because a food delivery concept sells on how the food looks.",
      },
    ],
    built: [
      "Video and picture display sections",
      "Reactive menus using JavaScript",
      "A delivery system concept for clean food",
    ],
  },

  BasketballFreeThrow: {
    facts: [
      { label: "My role", value: "[Your role]" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "[Completed or ongoing]" },
    ],
    overview: [
      "Basketball Free Throw AI predicts how likely a free throw is to go in, based on the shooter's posture. It uses data from over 232 videos.",
      "The models run behind a Flutter app, delivered as an APK, so the prediction can be tried from a phone.",
    ],
    architecture: [
      {
        name: "Python",
        role: "Data",
        note: "Prepares the data from the 232 videos that the models learn from.",
      },
      {
        name: "MediaPipe",
        role: "Posture tracking",
        note: "Picks out the shooter's body posture so it can be used as input for the models.",
      },
      {
        name: "TensorFlow",
        role: "Models",
        note: "CNN and VGG models built with Keras that predict the free throw shot rate from posture.",
      },
      {
        name: "Flutter",
        role: "Front end",
        note: "The app people use, deployed as an APK.",
      },
    ],
    decisions: [
      {
        title: "Posture as the input",
        body: "The models read posture rather than raw footage, so what they learn is about how the shot is taken.",
      },
      {
        title: "CNN and VGG models",
        body: "Two model types were used to predict the shot rate, which allowed their results to be compared.",
      },
      {
        title: "Flutter for the front end",
        body: "Flutter let the project ship as an APK, so it can be used on a phone.",
      },
    ],
    built: [
      "A dataset built from over 232 videos",
      "Posture tracking with MediaPipe",
      "CNN and VGG models that predict free throw shot rate",
      "A Flutter app delivered as an APK",
    ],
  },

  redcardML: {
    facts: [
      { label: "My role", value: "Data analyst" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "[Completed or ongoing]" },
    ],
    overview: [
      "This project looks at how a red card changes a football match, using machine learning to find the patterns.",
      "I worked as the data analyst, preparing the data and comparing SVM and KNN algorithms.",
    ],
    architecture: [
      {
        name: "Pandas",
        role: "Data",
        note: "Cleans and organizes the match data before any model sees it.",
      },
      {
        name: "scikit-learn",
        role: "Models",
        note: "Runs the SVM and KNN algorithms used to study the effect of red cards.",
      },
      {
        name: "Matplotlib",
        role: "Charts",
        note: "Turns the results into charts so the effect of red cards can be seen.",
      },
    ],
    decisions: [
      {
        title: "SVM and KNN",
        body: "Two different algorithms were used so the findings do not depend on a single method.",
      },
      {
        title: "Python for the analysis",
        body: "Pandas, scikit-learn and Matplotlib work well together, so the whole analysis stays in one workflow.",
      },
    ],
    built: [
      "Data preparation with Pandas",
      "SVM and KNN models in scikit-learn",
      "Charts of the results with Matplotlib",
    ],
  },

  "SHOMeHow-3D": {
    facts: [
      { label: "My role", value: "[Your role]" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "[Completed or ongoing]" },
    ],
    overview: [
      "SHOMeHow-3D is a VR / AR project that simulates a chemist's learning environment. It has 3D models, a presentation screen and a quiz area.",
      "It is built in PlayCanvas with Photon, and runs completely in the web browser.",
    ],
    architecture: [
      {
        name: "PlayCanvas",
        role: "3D engine",
        note: "Runs the learning environment in the browser: the 3D models, the presentation screen and the quiz area.",
      },
      {
        name: "TypeScript",
        role: "Logic",
        note: "The scripts that make the environment interactive.",
      },
      {
        name: "Photon",
        role: "Networking",
        note: "Connects the experience so it can be shared online.",
      },
    ],
    decisions: [
      {
        title: "Completely in the web",
        body: "Running in the browser means there is nothing to install, so a learning environment is a link away.",
      },
      {
        title: "A learning environment, not just a model",
        body: "A presentation screen and a quiz area turn the 3D space into somewhere to learn.",
      },
    ],
    built: [
      "A 3D chemist learning environment",
      "A presentation screen inside the environment",
      "A quiz area",
    ],
  },

  rouguelike: {
    facts: [
      { label: "My role", value: "[Your role]" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "[Completed or ongoing]" },
    ],
    overview: [
      "This is a roguelike game made in Unity where reinforcement learning handles both the combat and the UI roguelike elements.",
      "CNN models control the enemies and the player's character, so the game plays against itself.",
    ],
    architecture: [
      {
        name: "Unity",
        role: "Game",
        note: "The roguelike itself: the combat, the UI elements, the enemies and the player's character.",
      },
      {
        name: "Python",
        role: "Training",
        note: "Where the reinforcement learning is set up and run.",
      },
      {
        name: "PyTorch",
        role: "Models",
        note: "Builds the CNN models, alongside Keras, that decide what the enemies and the player's character do.",
      },
    ],
    decisions: [
      {
        title: "Reinforcement learning for combat",
        body: "Agents learn how to fight from experience instead of following hand-written rules.",
      },
      {
        title: "Handling the UI elements too",
        body: "The same approach also deals with the roguelike UI elements, not only the fights.",
      },
      {
        title: "CNN models",
        body: "CNN models give the characters a way to understand what is on the screen.",
      },
    ],
    built: [
      "A roguelike game in Unity",
      "CNN models for enemies and the player's character",
      "Reinforcement learning for combat and UI elements",
    ],
  },

  binusmon: {
    facts: [
      { label: "My role", value: "[Your role]" },
      { label: "Team", value: "[Solo or team size]" },
      { label: "Timeline", value: "[Start to end]" },
      { label: "Status", value: "[Completed or ongoing]" },
    ],
    overview: [
      "Binusmon is a Pokémon-style game with an interesting concept, built in Java with JavaFX.",
      "It has stats, type advantages and over 30 moves, with animations for the battles.",
    ],
    architecture: [
      {
        name: "Java",
        role: "Game logic",
        note: "Handles the stats, the type advantages and the 30+ moves.",
      },
      {
        name: "JavaFX",
        role: "Interface",
        note: "Draws the screens and plays the animations.",
      },
    ],
    decisions: [
      {
        title: "Type advantages",
        body: "Moves are stronger or weaker depending on type, which adds strategy to every battle.",
      },
      {
        title: "JavaFX for the UI",
        body: "JavaFX covers both the interface and the animations without leaving Java.",
      },
    ],
    built: [
      "Stats for every character",
      "Type advantages",
      "Over 30 moves",
      "Animations in JavaFX",
    ],
  },
};
