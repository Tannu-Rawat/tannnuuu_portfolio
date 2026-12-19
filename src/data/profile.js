// Everything about YOU lives here. Edit freely — the UI reads from this object.

export const profile = {
  name: 'Tannu Rawat',
  tagline: 'Turning curiosity into things worth clicking.',
  greeting: "Hi, I'm Tannu! 👋",

  // Add a real path once you drop a photo in src/assets/images/, e.g. '/src/assets/images/tannu.jpg'
  photo: null,

  bio: [
    "I'm Tannu Rawat, a B.Tech student specializing in Artificial Intelligence and Machine Learning at Indira Gandhi Delhi Technical University for Women.",
    "I enjoy building things with code, solving problems, experimenting with technology, and turning ideas into useful experiences.",
    "I'm especially interested in software development, web technologies, AI/ML and creating intuitive user experiences.",
  ],

education: [
  {
    type: 'university',
    school: 'Indira Gandhi Delhi Technical University for Women',
    duration: 'August 2023 – June 2027',
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    score: 'CGPA: 9.35',
  },
  {
    type: 'school',
    school: 'B.R. Mehta Vidya Bhawan Senior Secondary School',
    duration: 'June 2023',
    degree: 'Class XII',
    score: 'Percentage: 88%',
  },
  {
    type: 'school',
    school: 'Vanasthali Public School',
    duration: 'August 2021',
    degree: 'Class X',
    score: 'Percentage: 97%',
  },
],

  // Replace these with your real links whenever you have them.
  contact: {
    email: 'tannurawat.32006@gmail.com',
    linkedin: 'https://www.linkedin.com/in/tannu-rawat-782757278/',
    github: 'https://github.com/Tannu-Rawat',
    codolio: 'https://codolio.com/profile/Tannu32',
    resume: 'https://drive.google.com/file/d/1hhCYiZK4bnfEhTnTzD3OETSDe04-FHNy/view?usp=sharing',
  },

  // Drop an mp3 in src/assets/audio/ and point to it here.
  music: {
    title: '  Your Name',
    src: '/src/assets/audio/Your_name.mp3',
  },
};
