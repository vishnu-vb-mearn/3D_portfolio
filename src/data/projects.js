// Portfolio projects list.
// How to edit:
// - Set `featured: true` to highlight a project in the top Featured Work grid.
// - Keep `slug` URL-safe (lowercase letters and hyphens) for /projects/:slug routes.
// - Screenshots are imported from src/assets so Vite bundles and hashes them cleanly.
// - Leave unavailable `liveUrl` or `repoUrl` values as empty strings ('')
//   so unavailable link buttons stay hidden.

import starryNoelImg from '../assets/starryNoel.png';
import cinevaultImg from '../assets/cinevault.png';
import resumeBuilderImg from '../assets/resumeBuilder.png';
import zazzyImg from '../assets/zazzy.png';
import randomJokeGeneratorImg from '../assets/randomJokeGenerator.png';
import speedTypingImg from '../assets/speedTyping.png';

export const projects = [
  {
    slug: 'starry-noel',
    title: 'Starry Noel',
    featured: false,
    description:
      'An interactive Christmas-themed website featuring cinematic scroll animations, festive visuals and a dynamic Christmas countdown.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'GSAP',
      'ScrollTrigger',
      'Framer Motion',
      'Lucide React',
    ],
    image: starryNoelImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/starry-noel.git',
    liveUrl: 'https://starry-noel.vercel.app/',
  },
  {
    slug: 'cinevault',
    title: 'CineVault',
    featured: true,
    description:
      'A movie collection application that allows users to browse, search, add and edit movies, view movie details and manage their favourites using a JSON Server backend.',
    tech: ['React.js', 'Material UI', 'Axios', 'React Router', 'JSON Server'],
    image: cinevaultImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/movie_collection.git',
    liveUrl: 'https://movie-collection-lac.vercel.app/',
  },
  {
    slug: 'resume-builder',
    title: 'Resume Builder',
    featured: true,
    description:
      'A resume-building application that allows users to create, display and manage resume information using a JSON Server backend.',
    tech: ['React.js', 'Axios', 'JSON Server'],
    image: resumeBuilderImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/resumeBuilder_FE.git',
    liveUrl: 'https://resume-builder-fe-seven.vercel.app/',
  },
  {
    slug: 'zazzy-delivery-app',
    title: 'Zazzy Delivery App',
    featured: true,
    description:
      'A food delivery website interface featuring a visually appealing layout and modern styling.',
    tech: ['HTML', 'CSS'],
    image: zazzyImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/zazzy_delivery_app_html_css_animation.git',
    liveUrl: '',
  },
  {
    slug: 'random-joke-generator',
    title: 'Random Joke Generator',
    featured: false,
    description:
      'A web application that generates random jokes through a simple and interactive user interface.',
    tech: [], // TODO: Add confirmed technologies for Random Joke Generator
    image: randomJokeGeneratorImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/Random_joke_generator.git',
    liveUrl: '',
  },
  {
    slug: 'speed-typing-game',
    title: 'Speed Typing Game',
    featured: false,
    description:
      'An interactive typing game designed to help users practise and improve their typing speed.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: speedTypingImg,
    repoUrl: 'https://github.com/vishnu-vb-mearn/Speed_typing_game.git',
    liveUrl: '',
  },
];
