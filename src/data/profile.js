// Personal profile details for the portfolio.
// Edit the values below to update your name, bio, links, and resume path.

import resumePdf from '../assets/Vishnu Resume.pdf';

export const profile = {
  name: 'Vishnu V B',
  headline: 'Frontend Developer | Aspiring MERN Stack Developer',
  location: 'Tamil Nadu, India',
  tagline: 'Beyond Code. Into Creativity.',
  summary:
    'B.Sc. Physics graduate learning the MERN stack, interested in building responsive, user-focused web applications. Open to internships and entry-level roles.',
  openTo: 'Internships and entry-level roles',

  // Short factual paragraphs used in the About section.
  // Edit freely to reflect your story in your own voice.
  aboutParagraphs: [
    'I am a B.Sc. Physics graduate from Manonmaniam Sundaranar University, based in Tamil Nadu, India. Studying physics gave me a clear habit of breaking complex problems down into smaller, manageable parts.',
    'Today I am building on that problem-solving mindset by learning the MERN stack through hands-on training at Luminar Technolab. I focus on writing clean, responsive, and user-focused web applications with HTML, CSS, JavaScript, and React.js while strengthening my backend skills in Node.js, Express.js, and MongoDB.',
    'I am open to internships and entry-level roles where I can contribute, keep learning from experienced developers, and ship useful software.',
  ],

  // Social and contact links.
  // Tip: Set href to an empty string or remove an entry if you want to hide it.
  links: {
    linkedin: 'https://www.linkedin.com/in/vishnuvb2005/',
    github: 'https://github.com/vishnu-vb-mearn',
    email: 'vishnuvb2912@gmail.com',
  },

  // Resume PDF imported from src/assets so Vite bundles it for dev and production.
  resumePath: resumePdf,
};
