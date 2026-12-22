import type { Step } from '../components/Line.astro';
import cim from '../assets/logos/cim.svg';
import insat from '../assets/photos/insat-campus.jpg';
import mentor from '../assets/photos/orange-ai-hackathon-screen.jpg';
import logo from '../assets/logos/orange-smart-capex.svg';

export const journey: { year: string; steps: Step[] }[] = [
  {
    year: '2023 to 2024',
    steps: [
      { when: 'Jul 2023', kind: 'branch', title: 'Galactica', text: 'A two-player space shooter in Python. My first project on GitHub.', href: 'https://github.com/Yassinecoder06/Galactica' },
      { when: '2024', kind: 'main', title: 'Baccalauréat in Mathematics', result: '18.62 out of 20, ranked 152nd in Tunisia' },
      { when: 'Aug 2024', kind: 'branch', title: 'Pong', text: 'Single player, tournament and multiplayer.', href: 'https://github.com/Yassinecoder06/Pong' },
      { when: 'Sep 2024', kind: 'main', title: 'Software engineering at INSAT', text: 'I started my engineering studies in Tunis.' },
    ],
  },
  {
    year: '2025',
    steps: [
      { when: 'Jul 2025', kind: 'branch', title: 'Hockey', text: 'Two AI players that learn by evolution (NEAT), playing against each other.', href: 'https://github.com/Yassinecoder06/Hockey' },
      { when: '2025', kind: 'main', title: 'B-Tech 25', result: 'Honorable mention', text: 'WanderSphere, a travel planning app in Flutter with an AI guide.', href: 'https://github.com/Yassinecoder06/B_Tech-25' },
      { when: '12 – 14 Sep', kind: 'main', title: 'Seneca Hacks', text: 'NutriFit, a fitness and nutrition app built in 48 hours at INSAT.', href: '#nutrifit' },
      { when: '26 Nov 2025', kind: 'main', title: 'Hack For Good 4.0', result: '1st place', text: 'We classified how someone drives by combining the car’s own OBD-II signals with computer vision.', href: '#hack-for-good' },
    ],
  },
  {
    year: '2026',
    steps: [
      { when: 'Jan 2026', kind: 'branch', title: 'Zombie Run Bot', text: 'A YOLO model that plays a mobile game from screenshots.', href: 'https://github.com/Yassinecoder06/Zombie-Run-Bot' },
      { when: '18 Jan – 1 Feb', kind: 'main', title: 'Vectors in Orbit', text: 'Fin-e Trip, a shopping recommender that respects your budget, built on vector search.', href: 'https://github.com/Yassinecoder06/VectorsInOrbit_Hackathon' },
      { when: 'Feb 2026', kind: 'branch', title: 'FitTrack', text: 'Food, exercise and progress tracker in PHP and Postgres.', href: 'https://github.com/Yassinecoder06/Fitness_Tracker' },
      { when: '14 – 15 Feb', kind: 'main', title: 'GODS 5.0', text: 'My first machine learning competition: sorting company texts by environmental, social and governance topic. I kept improving the model after the event, to a score equivalent to 3rd place.', href: '#gods' },
      { when: 'Apr 2026', kind: 'main', title: 'Education Week, IEEE Education Society', text: 'IA Companion, a Raspberry Pi 3 box that teaches science with sensors, voice and a 3D scene.', href: '#ia-companion' },
      { when: '1 – 3 May', kind: 'main', title: 'National Re-Tech Fusion 3.0', result: '3rd place', text: 'An energy intelligence system for a factory, from the sensors to the digital twin.', href: '#nrtf' },
      { when: 'May 2026', kind: 'branch', title: 'Smart Reservation API', text: 'Room booking in Spring Boot that refuses double bookings.', href: 'https://github.com/Yassinecoder06/Projet_AR' },
      { when: 'Jun 2026', kind: 'branch', title: 'NeuroWeave', text: 'A local memory system for AI.', href: 'https://github.com/Yassinecoder06/NeuroWeave' },
      { when: 'Jul – Dec', kind: 'main', title: 'AI internship at Orange Digital Center', text: 'Six months on Smart CapEx, a platform that helps Orange Tunisia decide where to invest in its mobile network.', href: '#smart-capex' },
      { when: 'Jul 2026', kind: 'branch', title: 'JellyMusic downloader', text: 'Finds and files music from a plain sentence.', href: 'https://github.com/Yassinecoder06/JellyMusicDownloderCLI' },
      { when: 'Aug 2026', kind: 'branch', title: 'JellyMusic listener', text: 'Plays that music in the terminal, from a Jellyfin server or a local folder, with real album covers.', href: 'https://github.com/Yassinecoder06/JellyMusicListenerCLI' },
      { when: 'Aug 2026', kind: 'branch', title: 'Muse, AudioMatic and the CIM website', text: 'A self-hosted notes app, a music app, and the site of the INSAT maintenance club.', href: 'https://cim-insat.vercel.app' },
      { when: '24 – 27 Sep', kind: 'main', title: 'Securinets CTF Friendly', result: '9th of 399 teams', text: 'Team L society solved 186 security challenges.' },
      { when: 'Oct 2026', kind: 'main', title: 'TSYP14 NEXUS challenge, phase 1', text: 'AquaMesh, a small box under a drain cover that warns the city before the street floods.' },
      { when: '10 – 11 Oct', kind: 'main', title: 'HackCure', result: 'Finalist', text: 'PiCare, a hospital ward system that keeps working when the network fails.', href: '#picare' },
      { when: 'Nov 2026', kind: 'branch', title: 'Local Coder MCP', text: 'Turns any AI chat into a coding agent that works on your own machine.', href: 'https://github.com/Yassinecoder06/Local_Coder_MCP' },
      { when: '13 – 25 Nov', kind: 'main', title: 'IA Éthique 360', result: '4th place, second JEI final in a row', text: 'SignePourMoi turns French into French Sign Language, signed by a 3D avatar.', href: '/projects/signepourmoi/' },
      { when: '4 Dec', kind: 'main', title: 'Orange Summer Challenge', result: '1st place in Tunisia', text: 'Smart CapEx won the national final. We pitched it to more than 200 people, and it now goes on to the international phase.', href: 'https://www.challenges.tn/entreprises/orange-summer-challenge-2026-ox4labs-remporte-le-1er-prix/' },
      { when: '13 – 16 Dec', kind: 'main', title: 'Orange AI Hackathon', result: 'AI mentor', text: 'I explained the challenge to more than 30 teams, helped them through it and took part in their technical evaluation. The problem: link network quality, complaints and churn to decide which customers to help first. Every team worked in its own AWS account, with the data on Amazon S3 and CPU or GPU machines on EC2.' },
    ],
  },
];

export const contests: { name: string; host: string; solved: number; result: string }[] = [
  { name: 'IEEEXtreme 19.0', host: 'IEEE', solved: 4, result: '' },
  { name: 'League of Coders', host: 'ENIT', solved: 3, result: '' },
  { name: 'CodeQuest 3.0', host: 'INSAT', solved: 7, result: '5th' },
  { name: 'Ruins Round', host: 'ISI', solved: 10, result: '5th, one first solve' },
  { name: 'Brain Games Expo', host: 'ESEN', solved: 8, result: '2nd, two first solves' },
  { name: 'Winter Cup 8.0', host: 'INSAT', solved: 4, result: '' },
  { name: 'Taktik 1.1', host: 'FST', solved: 10, result: '10th' },
];

// The real history of SignePourMoi. Shown short on the home page and in full on its own page.
export const attempts: Step[] = [
  { kind: 'stop', title: 'Translate French into sign words', result: 'Not one exact match', text: 'We fine-tuned T5 and mT5 to turn a sentence into a list of signs. On 28 French sentences they had never seen, neither model got a single one fully right. There was too little paired data to learn from.' },
  { kind: 'stop', title: 'Join signs with a GAN', result: 'Half a percent better than a straight line', text: 'A GAN was meant to make natural transitions between signs. It barely beat simple interpolation, and its movement was rougher where two signs meet.' },
  { kind: 'stop', title: 'Stitch signs from a dictionary', result: 'Real signs, but only 942 of them', text: 'Each sign was captured from a real person, so it looked right. But the dictionary covered little more than half of the words that matter in a sentence.' },
  { kind: 'stop', title: 'First generator', result: 'Small, dull movement', text: 'Our first model that wrote its own motion played safe. It averaged all the possible signs, so the hands moved at about a third of a real interpreter’s speed.' },
  { kind: 'stop', title: 'Second generator', result: 'It never stopped moving', text: 'Finer motion tokens and stronger guidance from the text brought the movement back. But real signing has pauses, and this model had almost none.' },
  { kind: 'main', title: 'SignaGen', result: 'A generator that knows when to hold still', text: 'A small extra network predicts the pauses. Two refiners then correct the fingers and bring the face to life. This is the model in the app.' },
];

// Roles, oldest first.
export const experience = [
  { org: 'INSAT', image: insat, alt: 'The INSAT building in Tunis', role: 'Software engineering student', when: 'Sep 2024 – now', points: ['Entered after a Baccalauréat in Mathematics with 18.62 out of 20, ranked 152nd in Tunisia', 'Two finals in a row at the hackathons of Junior Entreprise INSAT', 'Competitive programming, security contests and side projects all along'], tags: ['Algorithms', 'Software design', 'Machine learning'] },
  { org: 'CIM INSAT', logo: cim, alt: 'CIM logo, Club INSAT Maintenance', role: 'Club website', when: 'Aug 2026', points: ['Built the public site of the INSAT maintenance club', 'A 3D bike takes itself apart as you scroll'], tags: ['Web', '3D', 'Vercel'], href: 'https://cim-insat.vercel.app' },
  { org: 'Orange Digital Center', logo, alt: 'Orange Smart CapEx logo', role: 'AI intern', when: 'Jul 2026 – Dec 2026', points: ['Worked on Smart CapEx, a platform that helps Orange Tunisia decide where to invest in its mobile network', 'Learned the telecom field beside Orange’s own teams', 'Pitched it with the team to more than 200 people and won the national final'], tags: ['Forecasting', 'Optimisation', 'AI agents', 'Docker'], href: '#smart-capex' },
  { org: 'Orange AI Hackathon', image: mentor, whole: true, alt: 'The stage screen of the Orange AI Hackathon: AI for Telecom Innovation, with the Orange Digital Center, IEEE Tunisia Section and AWS logos', role: 'AI mentor', when: '13 – 16 Dec 2026', points: ['Explained the challenge to more than 30 teams and helped them through it', 'Took part in the technical evaluation', 'The problem: link network quality, complaints and churn to decide which customers to help first', 'Teams built on AWS: data on Amazon S3, CPU and GPU machines on EC2'], tags: ['Mentoring', 'AWS', 'Amazon S3', 'Amazon EC2', 'Machine learning'] },
];

// Codeforces activity, October 2025 to September 2026, copied from the profile page: one string per weekday from Sunday,
// one digit per week, 0 (nothing) to 4 (most), a space for a day still to come.
export const activity = [
  '0040300003004000014040000003222201000202424230400340',
  '0000400400000000000000000004310300000444442330000010',
  '0000000103400300000000000000200140000044424000000203',
  '0200000000000000000000000003340010000344233000000404',
  '0210300103000000000000000004100400020044224003000404',
  '0000200322440000000000000003440000020444422222000003',
  '240200002404040040040040000414000002304434200000003 ',
];
