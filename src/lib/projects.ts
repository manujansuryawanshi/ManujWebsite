import { Project, Owner } from './types';

export type { Project, Owner };

export const owner: Owner = {
  name: "Manujan Suryawanshi",
  role: "XR Designer | 3D Generalist | Game Design",
  location: "Pune, India",
  email: "manujansuryawanshi@gmail.com",
  bio: "I design games and experiences people play with their whole body: in a headset, on a phone over a table, or in front of a stage camera. I studied history before design, so a lot of my work starts from Indian myth and craft. I am finishing an M.Des in Immersive Media Design at MIT-ADT, Pune (2027).",
  website: "https://manujansportfolio.vercel.app",
  website_github: "https://github.com/manujansuryawanshi/Portfolio",
  links: {
    linkedin: "https://www.linkedin.com/in/manujansuryawanshi/",
    behance: "https://www.behance.net/manujsuryawanshi24",
    youtube: "https://www.youtube.com/@manuj_exe/videos"
  },
  tools: ["Unity (C#)", "Unreal (Blueprints)", "Meta Quest", "AR Foundation / ARCore", "Blender", "Maya", "Substance Painter", "Figma", "After Effects", "Nuke", "Premiere Pro", "Photoshop"],
  cv: "/cv/Manujan_Suryawanshi_CV.pdf",
  portrait: "/images/profile/portrait.webp"
};

export const projects: Project[] = [
  {
    slug: "torii-clash",
    name: "Torii Clash",
    short_description: "Body-tracked two-player fighting game for a live stage.",
    long_description: "Two volunteers walk out of the crowd, step onto floor marks and fight with their own bodies. A webcam reads punches, blocks and footwork, and two fighters duel on a 3D stage built to be read from 20 metres away. Wrist speed and elbow angle become a punch; both wrists at the face for 0.2 s becomes a block; every motion is scaled by shoulder width so tall and short players play the same game. YOLOv8-pose runs inside Unity's Inference Engine and tracks up to two people; a One Euro filter and confidence gating turn raw joints into clean gesture events. Inputs share one interface (camera, keyboard, recorded pose file or AI), so it never dies on stage. Show flow: attract mode, raise both hands to ready up, short tutorial, fight, slow-motion finish, automatic reset.",
    tech_stack: ["Unity 6.6 (URP)", "C#", "Unity Inference Engine", "YOLOv8-pose", "One Euro filter", "Blender"],
    live_url: "https://manujansportfolio.vercel.app/work/torii-clash",
    github_url: null,
    image: { path: "01_torii-clash/images/SCR_ChampionSelect.png", url: "https://manujansportfolio.vercel.app/media/torii/hero.webp" },
    category: "Game design",
    year: "2026",
    role: "Game design, Unity development, 3D and UI",
    platform: "Windows, stage screen + webcam",
    highlight: "20 s to learn, from the crowd",
    folder: "01_torii-clash",
    links: []
  },
  {
    slug: "sunken-refuge",
    name: "Whispers of the Sunken Refuge",
    short_description: "VR puzzle escape room in a flooded dungeon, four chambers, almost no text.",
    long_description: "A flooded dungeon where time has stopped. Players read the space, light the jars in the right order, drain the courtyard and cross the water past its guardians to escape by boat. Every chamber teaches one hand verb: grab, toggle or rotate. Light, sound and water level tell you when you are right. Chambers: the jar hall (touch jars in sequence), the courtyard (stone platforms and water level), the drainage room (turn wheels to redirect flow) and the final passage (read the creatures' behaviour to cross). Spatial audio guides the player: dripping water, chimes on success, crackling torches, heavy stone doors. Also shown as 'Echoes of the Enchanted Dungeon'.",
    tech_stack: ["Unity", "C#", "XR Interaction Toolkit", "Room-scale VR", "Spatial audio"],
    live_url: "https://manujansportfolio.vercel.app/work/sunken-refuge",
    github_url: null,
    image: { path: "02_sunken-refuge/images/Whispersof theSunkenrefuge.png", url: "https://manujansportfolio.vercel.app/media/sunken/hero.webp" },
    category: "XR / VR",
    year: "2026",
    role: "Level design, puzzle design, environment art, development",
    platform: "Room-scale VR",
    highlight: "4 puzzle chambers, almost no text",
    folder: "02_sunken-refuge",
    links: [
      { label: "Behance case study", url: "https://www.behance.net/gallery/248513603/Game-Design-Escape-Room-Experiment" },
      { label: "YouTube gameplay", url: "https://www.youtube.com/watch?v=aoa5cU3SaiI" }
    ],
    note: "Key art is generated concept art. Videos are in-engine."
  },
  {
    slug: "tiny-tracks",
    name: "Tiny Tracks AR",
    short_description: "AR toy-car racer that turns any table into a track for a 90-second break.",
    long_description: "Short phone breaks often end up more stressful than the work. Tiny Tracks turns any table into a toy-car track, so a break feels like playing with die-cast cars again: swipe, drift and put the phone down. Interface clutter is cut to the minimum; swipe controls and comic-style hit feedback replace tutorials, so the first race starts within seconds. A player survey shaped the scope: short sessions, low learning curve, instant reward. The build is kept light for mid-range phones. Demoed at the IMD design show, with visitors racing on tablets placed on a table.",
    tech_stack: ["Unity", "AR Foundation", "ARCore", "C#", "Android"],
    live_url: "https://manujansportfolio.vercel.app/work/tiny-tracks",
    github_url: null,
    image: { path: "03_tiny-tracks-ar/images/TinyTracks.png", url: "https://manujansportfolio.vercel.app/media/tinytracks/hero.webp" },
    category: "AR / Mobile game",
    year: "2026",
    role: "UX research, game design, AR development",
    platform: "Android",
    highlight: "90 s: one break, one race",
    folder: "03_tiny-tracks-ar",
    links: [],
    note: "Academic concept. Hot Wheels is a Mattel trademark, used for a student project only."
  },
  {
    slug: "warli-seasons",
    name: "Warli Seasons",
    short_description: "AR painting game that teaches the Warli farming year through drawing.",
    long_description: "Pick a season, place an unfinished Warli painting on a floor or wall, and complete it with your finger. The game recognises what you draw and explains how it belongs to that season; then your drawing joins the painting and starts to dance. A $P stroke recogniser reads people, trees, suns, birds and crops at about 86% accuracy, fully offline. Unknown shapes become your own named symbol: there are no wrong drawings. Three seasons: Unhala (summer work), Pavsala (first rains), Hivala (harvest dance). Every painting, icon and sound is generated from JSON content, with no image or model files. An elder's quiz with picture answers checks learning. Basis of the CICON 2026 IEEE paper 'A Culturally Sensitive Game Design Framework'.",
    tech_stack: ["Unity 6", "ARCore", "C#", "$P stroke recogniser", "Procedural art", "JSON content pipeline"],
    live_url: "https://manujansportfolio.vercel.app/work/warli-seasons",
    github_url: null,
    image: { path: "04_warli-seasons/images/all_three.png", url: "https://manujansportfolio.vercel.app/media/warli/all_three.webp" },
    category: "AR / Serious game",
    year: "2026",
    role: "Game design, systems, procedural art",
    platform: "Android",
    highlight: "86% drawings recognised, offline",
    folder: "04_warli-seasons",
    links: [],
    note: "Prototype. Paintings are generated placeholders in Warli style, to be replaced with work by Warli artists."
  },
  {
    slug: "samudra-manthan",
    name: "Samudra Manthan VR",
    short_description: "6DoF VR mythology experience built around one gesture: grab and pull.",
    long_description: "The churning of the ocean of milk, told as a short ritual you take part in. You grab the serpent rope and pull, and the cosmos answers. The whole experience rests on one embodied action; between pulls, still cinematic tableaus carry the story, with 2.5D volumetric layers that give depth without the cost of full scenes. Real-time lighting, materials and composition recreate the myth's scale, tuned for the Quest's mobile chip to hold a stable frame rate. Samudra Manthan is a story about effort shared between opposing sides, and VR lets you feel that effort in your arms.",
    tech_stack: ["Unreal Engine 5.7", "Blueprints", "Meta Quest 2/3 standalone", "OpenXR"],
    live_url: "https://manujansportfolio.vercel.app/work/samudra-manthan",
    github_url: null,
    image: { path: "05_samudra-manthan-vr/images/SamudraManthan.png", url: "https://manujansportfolio.vercel.app/media/samudra/hero.webp" },
    category: "XR / VR",
    year: "2026",
    role: "Experience design, environments, interaction, optimisation",
    platform: "Meta Quest 2 and 3, standalone",
    highlight: "1 gesture carries the story",
    folder: "05_samudra-manthan-vr",
    links: [
      { label: "Behance case study", url: "https://www.behance.net/gallery/247350459/Samudra-Manthan-A-VR-Immersive-Narrative-Experience" },
      { label: "YouTube full experience", url: "https://www.youtube.com/watch?v=WoTBP4oVQVU" }
    ]
  },
  {
    slug: "stellar-exploration",
    name: "Stellar Exploration",
    short_description: "Story-driven astronomy simulation: fly to a black hole and switch the light you see with.",
    long_description: "Fly to the most extreme places in the universe and see gravitational lensing and accretion disks up close. Nova, a small star companion, explains each one in plain words. Custom spectrum-shifting shaders swap between visible light and near-infrared in real time. Three-level curriculum: planet formation (break up asteroids), stellar nurseries (observe nebulae through Hubble and James Webb style telescopes), space probes and singularity (collect data, fly into the black hole). A MetaHuman guide and podcast-style spatial narration replace text panels; gaze-triggered interactions avoid tired arms; switch between PC and headset at any time. Held above 72 FPS. Exhibited at Meraki '26, MIT Institute of Design pre-graduation show (scientific visualisation).",
    tech_stack: ["Unreal Engine 5", "Blueprints", "Custom post-process materials", "MetaHuman", "Mixed reality"],
    live_url: "https://manujansportfolio.vercel.app/work/stellar-exploration",
    github_url: null,
    image: { path: "06_stellar-exploration/images/StellarastroViz.png", url: "https://manujansportfolio.vercel.app/media/stellar/hero.webp" },
    category: "Simulation / Technical art",
    year: "2026",
    role: "Solo: design, shaders, Blueprints, UI",
    platform: "PC and mixed reality",
    highlight: "72+ FPS, comfortable in a headset",
    folder: "06_stellar-exploration",
    links: [
      { label: "Behance case study", url: "https://www.behance.net/gallery/258883083/Stellar-Exploration-Game-Simulation" },
      { label: "YouTube walkthrough", url: "https://www.youtube.com/watch?v=ll3yQgwEgrw" }
    ]
  },
  {
    slug: "nebula",
    name: "Nebula",
    short_description: "XR community and walkable marketplace for XR portfolios, studios and mentors.",
    long_description: "XR work is spatial, but XR portfolios are still flat PDFs. Nebula lets students show work and find mentors, and lets studios open showrooms that clients can walk through. The app detects a connected headset and starts in VR; without one it opens on desktop, so anyone can join. Market gap research, a business model canvas and personas led to a full screen flow in Figma, then a working Unity prototype. Made with Shrishti Poi Anglo.",
    tech_stack: ["Unity 6", "C#", "Meta Quest 3S", "Figma", "OpenXR"],
    live_url: "https://manujansportfolio.vercel.app/work/nebula",
    github_url: null,
    image: { path: "07_nebula/images/Screenshot 2026-11-06 185206.png", url: "https://manujansportfolio.vercel.app/media/nebula/hero.webp" },
    category: "XR / UX",
    year: "2026",
    role: "Service design, XR UX, Unity development",
    team: "With Shrishti Poi Anglo",
    platform: "Meta Quest 3S and PC",
    highlight: "VR + PC: opens wherever you are",
    folder: "07_nebula",
    links: []
  },
  {
    slug: "asset-vault",
    name: "3D Asset Development (T Plus Plus internship)",
    short_description: "Game-ready props for a confined-space VR safety trainer in Unreal Engine 5.",
    long_description: "3D Asset Developer at T Plus Plus (Jul to Sep 2026): game-ready props for a confined-space VR safety trainer, such as the rescue tripod, harness, gas detector, manhole, valves, helmet lamp and radio. Each asset starts from its triangle and texture budget, with power-of-two textures set up for engine streaming. Also MetaHuman motion-capture tests for VR training characters (shivering, leaning, body shift, covering eyes, twisted neck), in videos/metahuman-mocap. Also includes a personal sci-fi door asset (Substance-textured, four lighting setups).",
    tech_stack: ["Blender", "Maya", "Substance Painter", "InstaMAT", "Unreal Engine 5", "MetaHuman", "Motion capture"],
    live_url: "https://manujansportfolio.vercel.app/work/asset-vault",
    github_url: null,
    image: { path: "08_3d-assets-tplusplus/images/3.png", url: "https://manujansportfolio.vercel.app/media/archive/asset-3.webp" },
    category: "3D art",
    year: "2026",
    role: "3D asset developer",
    folder: "08_3d-assets-tplusplus",
    links: [
      { label: "Behance asset work", url: "https://www.behance.net/gallery/258634605/3d-Asset-Devolopment" },
      { label: "YouTube showreel", url: "https://www.youtube.com/watch?v=XnWZcxA3qTI" }
    ]
  },
  {
    slug: "freelance-3d-motion",
    name: "Freelance 3D, product films and motion graphics",
    short_description: "Product films, logo animations, trophy designs and a 3D-print window model for clients.",
    long_description: "Freelance and personal films modelled and lit in Blender and finished in After Effects: a cinematic bottle product animation, iCube Industries and Rieco logo animations, BMW motion-graphics spots, trophy design renders, and a window model prepared for 3D printing. Earlier Maya and Blender studies (props, characters, interiors) are in _web-optimized/archive/past.",
    tech_stack: ["Blender", "After Effects", "Maya", "Premiere Pro", "Photoshop"],
    live_url: "https://manujansportfolio.vercel.app/work/asset-vault",
    github_url: null,
    image: { path: "09_freelance-3d-motion/images/Trophy5.png", url: "https://manujansportfolio.vercel.app/media/archive/trophy.webp" },
    category: "3D art / Motion graphics",
    folder: "09_freelance-3d-motion",
    links: [
      { label: "BMW motion graphics", url: "https://www.youtube.com/watch?v=pDxBoqMOHVg" },
      { label: "Cinematic 3D product animation", url: "https://www.youtube.com/watch?v=N268ooG3GeM" },
      { label: "3D logo animation", url: "https://www.youtube.com/watch?v=01m8gYASdgk" }
    ]
  },
  {
    slug: "showreels",
    name: "VFX and 2D animation showreels",
    short_description: "Compositing, clean-up and shot finishing, plus hand-drawn 2D animation.",
    long_description: "Personal showreels from animation and VFX training: compositing, roto, clean-up and shot finishing in Nuke and After Effects, and a 2D animation reel. Also includes the IMD showreel edit.",
    tech_stack: ["Nuke", "After Effects", "Premiere Pro"],
    live_url: "https://manujansportfolio.vercel.app/work/asset-vault",
    github_url: null,
    image: { path: null, url: null },
    category: "VFX / Animation",
    folder: "10_showreels",
    links: [
      { label: "VFX showreel", url: "https://www.youtube.com/watch?v=yieXJihxZQQ" },
      { label: "2D animation showreel", url: "https://www.youtube.com/watch?v=j6_PkQK-7M8" }
    ]
  },
  {
    slug: "unreal-environments",
    name: "Unreal environments and experiments",
    short_description: "Real-time environment building, a VR assignment and a ConvAI talking-NPC experiment.",
    long_description: "Unreal Engine 5 coursework and experiments: environment building and lighting, an interactive demo, a VR build, and a ConvAI experiment with a conversational AI NPC.",
    tech_stack: ["Unreal Engine 5", "Blueprints", "ConvAI"],
    live_url: "https://manujansportfolio.vercel.app/work/asset-vault",
    github_url: null,
    image: { path: null, url: null },
    category: "Environment art / Experiments",
    folder: "11_unreal-environments-experiments",
    links: [
      { label: "Environment making in Unreal", url: "https://www.youtube.com/watch?v=Lvy-njhXnuM" },
      { label: "Environment creation in Unreal", url: "https://www.youtube.com/watch?v=gy-wCvC5YjQ" }
    ]
  },
  {
    slug: "shastra-fighter",
    name: "Shastra and Shaastra (capstone, in progress)",
    short_description: "Indian martial arts fighting game: scripture fights, debates and shlokas.",
    long_description: "Capstone game in pre-production: a fighting game built on Indian martial arts, where fights, debates and shlokas share one system. Includes a game design bible and a 14-board research map covering market and precedents, roster, combat design, tech pipeline, world and story, a 6-month plan, risks, moodboard and sketches.",
    tech_stack: ["Game design documentation", "Research"],
    live_url: null,
    github_url: null,
    image: { path: "12_capstone-shastra-fighter/images/", url: null },
    category: "Game design",
    year: "2027",
    folder: "12_capstone-shastra-fighter",
    links: []
  },
  {
    slug: "colour-song",
    name: "Colour Song",
    short_description: "Unity Android music app.",
    long_description: "Unity Android music app. The APK is in builds/. Description is a placeholder. Confirm before publishing.",
    tech_stack: ["Unity", "C#", "Android"],
    live_url: null,
    github_url: null,
    image: { path: null, url: null },
    category: "Mobile app",
    folder: "13_colour-song-app",
    links: [],
    note: "Description is a placeholder. Confirm before publishing."
  },
  {
    slug: "design-research",
    name: "Design research (M.Des semester 1)",
    short_description: "Systems design, data viz, UX research, semiotics, narrative and typography one-pagers.",
    long_description: "Pataleshwar Cave Temple heritage system design; 'M.Des in India 2020-2025 at a Glance' data visualisation; Dear Data poster; user-centred ethnographic research; Decentraland semiotic analysis; 'Jar of Memories' narrative module (team); typography and movie-poster work; Kaalam business pitch deck.",
    tech_stack: ["Figma", "Illustrator", "Photoshop", "InDesign"],
    live_url: null,
    github_url: null,
    image: { path: "14_design-research/images/system design 1 pager.png", url: null },
    category: "Design research",
    year: "2025",
    folder: "14_design-research",
    links: []
  }
];

export const categories = Array.from(new Set(projects.map(p => p.category))).sort();

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter(p => p.category === category);
}