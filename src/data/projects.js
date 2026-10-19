// Every project gets its own full spread automatically.
// Supported fields: title, date, techStack, description, github, live, image, gallery, location, notes, annotation.
// Missing optional fields are simply hidden — nothing breaks.
export const projects = [
  {
    title: 'Seva Sangini',
    date: 'May 2025',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'AI Chatbot Integration'],
    description:
      'Designed a web app for ASHA and ANM workers to manage patient records, identify high-risk cases, and track tasks via an intuitive real-time dashboard. Integrated an AI-powered chatbot to address maternal and child health queries.',
    github: 'https://github.com/Tannu-Rawat/Seva_Sangini', // add repo URL
    live: 'https://seva-sangini.vercel.app/', // add live URL
    image:  '/src/assets/images/seva_sangini.png',
    gallery: [],
    annotation: 'built to actually help people ✦',
  },
  {
    title: 'SwasthyaSaathi – Your AI Health Companion',
    date: 'March 2025',
    techStack: ['React Native', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Botpress', 'SQLite'],
    description:
      'Built a multilingual, offline-first chatbot that recommends 15+ health schemes via voice/text. Supports an interactive and user-friendly UI/UX, designed for rural, low-literacy users.',
    github: 'https://github.com/aditi75432/swasthya-saathi',
    live: 'https://swasthyasaathi.vercel.app/',
    image: '/src/assets/images/swasthya_saathi.png',
    gallery: [],
    annotation: 'offline-first was the fun part ✦',
  },

  {
  title: 'Indian Food Classification',
  techStack: [
    'Python',
    'TensorFlow',
    'MobileNetV2',
    'EfficientNet-B0',
    'ResNet50'
  ],
  description:
    'A deep learning project for classifying 89 Indian food categories using transfer learning. Compared MobileNetV2, EfficientNet-B0, and ResNet50 with progressive fine-tuning and evaluated their performance across accuracy, precision, recall, and F1-score.',
  github: 'https://github.com/Tannu-Rawat/Indian-Food-Image-Recognition',
  live: '',
  image: '/src/assets/images/indian_food_reco.png',
  gallery: [],
  annotation: 'ResNet50 came out on top ✦',
  },
  {
  title: 'UniVerse',
  date: '',
  description:
    'A web portal for IGDTUW students and faculty to access resources, events, important links, and communication tools. Features UniChat for real-time messaging and Ask Indu, an NLP-based chatbot for college information.',
  techStack: [
    'HTML',
    'CSS',
    'JavaScript',
    'Bootstrap',
    'Next.js',
    'Pusher',
    'MongoDB',
    'Node.js',
    'Python',
    'Flask',
    'NLP'
  ],
  github: 'https://github.com/Tannu-Rawat/UNIVERSE',
  live: '',
  image: '/src/assets/images/universe.png',
  annotation: 'built for my campus ✦'
}
];
