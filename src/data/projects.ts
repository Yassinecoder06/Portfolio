import liveVideo from '../assets/videos/signepourmoi-demo.mp4';
import companionVideo from '../assets/videos/ia-companion-demo.mp4';
import picare from '../assets/photos/picare-bedside-node.jpg';
import live from '../assets/videos/signepourmoi-demo-cover.jpg';
import companion from '../assets/videos/ia-companion-demo-cover.jpg';

export const projects = [
  {
    id: 'smart-capex',
    tab: 'Smart CapEx',
    title: 'Orange Smart CapEx',
    result: '1st place, Orange Summer Challenge Tunisia 2026',
    flow: [['Network data', 'Demand'], ['Map', 'Forecasts', 'Radio model'], ['Optimiser'], ['AI agent explains'], ['A human decides']],
    text: [
      'I joined my first hackathons in my second year at INSAT, and I loved turning an idea into something real. One wish was left: to build a true system from end to end, close to what runs in production. That is why I applied to the Orange Summer Challenge.',
      'I hardly knew telecoms. Beside Orange Tunisia’s teams, I learned how a mobile network behaves and how a company decides where to invest in it. Together with OX4Labs, seven of us turned that into Smart CapEx, then pitched it to more than 200 people.',
    ],
    parts: ['One data platform', '2D and 3D network map', 'Traffic forecasts', 'Radio simulation', 'Investment optimiser', 'Local AI agent that explains each choice'],
    links: [['Read the press article', 'https://www.challenges.tn/entreprises/orange-summer-challenge-2026-ox4labs-remporte-le-1er-prix/']],
  },
  {
    id: 'picare',
    tab: 'PiCare',
    title: 'PiCare',
    result: 'Finalist, HackCure 2026',
    image: picare,
    alt: 'The PiCare bedside node: a Raspberry Pi wired to buttons, a dial, an amplifier and a speaker',
    text: [
      'It is 3 am, a few nurses share twelve patients, and the internet is down. PiCare tells them who to see first, and why. A patient presses a real button beside the bed, and the call reaches a nurse’s phone without leaving the ward’s own network.',
      'The hard part was failure. When the connection drops, the bedside device keeps the call, tells the patient, and sends it once the network returns. Every suggestion shows its reasons, and a clinician always decides.',
    ],
    parts: ['Raspberry Pi bedside node', 'MQTT over TLS', 'Explainable triage score', 'Store and forward', 'Digital twin of the ward'],
    links: [['See the code', 'https://github.com/Yassinecoder06/HackCure_Hackathon']],
  },
  {
    id: 'signepourmoi',
    tab: 'SignePourMoi',
    title: 'SignePourMoi',
    result: '4th place, IA Éthique 360',
    image: live,
    video: liveVideo,
    alt: 'A French government speech on the left. On the right, the SignePourMoi avatar signs it in French Sign Language, with subtitles',
    text: [
      'French goes in, as text, voice or film subtitles. A 3D avatar signs it in French Sign Language, with the movement of the hands and the grammar of the face.',
      'There was no ready solution to copy, so we built the data, the models, and a way to measure them. Five attempts failed before one worked.',
    ],
    parts: ['Our own signing corpus', 'Motion tokens', 'Transformer generator', 'Pause model', 'MetaHuman in the browser', 'AR'],
    links: [['Read how it was built', '/projects/signepourmoi/'], ['Open the live site', 'https://forum.yassinejemmali.me']],
  },
  {
    id: 'nrtf',
    tab: 'Factory energy',
    title: 'Energy intelligence for a factory',
    result: '3rd place, National Re-Tech Fusion 3.0',
    flow: [['Sensors', 'Invoices', 'Reports'], ['MQTT, Kalman', 'OCR and LLM'], ['One energy model'], ['Anomalies', 'Digital twin']],
    text: [
      'A factory’s energy story is scattered between sensors, photographed invoices and spreadsheets. In one weekend we built the three layers that join it up.',
      'Sensors on a Raspberry Pi send cleaned readings through MQTT. OCR and language models read the invoices into one common unit and link them in a knowledge graph. A digital twin then shows where heat is wasted and what recovering it would save.',
    ],
    parts: ['Kalman filtering', 'MQTT and Nginx', 'OCR and LLM extraction', 'Anomaly detection', 'Digital twin'],
    links: [
      ['Phase 1', 'https://github.com/Yassinecoder06/NRTF_Phase1_BEASTARS'],
      ['Phase 2', 'https://github.com/adamlandolsi907-lgtm/NRTF_Phase2_BEASTARS'],
      ['Phase 3', 'https://github.com/adamlandolsi907-lgtm/digital-twin'],
    ],
  },
  {
    id: 'hack-for-good',
    tab: 'Driving style',
    title: 'Reading how someone drives',
    result: '1st place, Hack For Good 4.0',
    flow: [['OBD-II port', 'Camera'], ['Driving signals', 'Road view'], ['Neural network'], ['Calm', 'Normal', 'Aggressive']],
    text: [
      'A camera sees the road but not the pedal. The car’s own computer knows the pedal but not the road. We used both to tell calm, normal and aggressive driving apart.',
      'We read the signals straight from the OBD-II port, worked out which ones really describe behaviour, and trained a neural network on short windows of driving. Computer vision added what the sensors cannot see.',
    ],
    parts: ['OBD-II telemetry', 'Feature engineering', 'PyTorch', 'Computer vision'],
    links: [['See the code', 'https://github.com/Yassinecoder06/AI-Forum']],
  },
  {
    id: 'ia-companion',
    tab: 'IA Companion',
    title: 'IA Companion',
    result: 'Education Week, IEEE Education Society',
    image: companion,
    video: companionVideo,
    alt: 'IA Companion demo: a wooden box of sensors controls light rays and logic gates in an Unreal Engine scene',
    text: [
      'A science lesson you can hold. A Raspberry Pi 3 sits in a wooden box with buttons, light sensors and a gyroscope. Turn the box, and the mirrors turn in an Unreal Engine scene until the light ray finds its way.',
      'Ask it a question out loud and it answers out loud. Speech recognition, the language model and the voice are all open models that can run on your own machines, without a cloud service.',
    ],
    parts: ['Raspberry Pi 3 and GPIO', 'Whisper speech to text', 'Ollama', 'Piper voice', 'WebSockets', 'Unreal Engine'],
    links: [['See the code', 'https://github.com/Yassinecoder06/EducationWeek_Hackathon']],
  },
  {
    id: 'gods',
    tab: 'Company texts',
    title: 'Sorting company texts',
    result: 'GODS 5.0, my first machine learning competition',
    flow: [['Company texts'], ['Word patterns', 'Language model'], ['CatBoost', 'Regression'], ['Final model'], ['Environment', 'Social', 'Governance', 'None']],
    text: [
      'Does a sentence from a company talk about the environment, people, or how it is run? It can be several at once, or none, and the training data was small.',
      'Two views of each text, its words and its meaning, go to separate models, and a last one learns whom to trust. I kept improving it after the event, to a score equivalent to 3rd place.',
    ],
    parts: ['FinBERT', 'TF-IDF', 'CatBoost', 'Stacking', 'Threshold tuning'],
    links: [['See the code', 'https://github.com/Yassinecoder06/GODS5.0_Hackathon']],
  },
  {
    id: 'nutrifit',
    tab: 'NutriFit',
    title: 'NutriFit',
    result: 'Seneca Hacks 2025, 48 hours at INSAT',
    flow: [['Body and level', 'Goal'], ['Fine-tuned T5'], ['Daily plan'], ['Meals', 'Workouts', 'Sleep']],
    text: [
      'Most fitness apps give everyone the same plan. NutriFit starts from your age, body, level and goal.',
      'We fine-tuned a small language model on the hackathon’s data to write a plan of meals, training and rest, and put it behind an API. Beside it we built the mobile app, with accounts, workouts, a rest timer and progress tracking.',
    ],
    parts: ['Flutter', 'T5 with LoRA', 'FastAPI', 'Supabase'],
    links: [['See the code', 'https://github.com/Yassinecoder06/NutriFit_APP']],
  },
];
