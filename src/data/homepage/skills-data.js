import { AiFillAppstore } from 'react-icons/ai'
import { FaCss3, FaWordpress, FaDatabase, FaGitAlt, FaFigma } from 'react-icons/fa6'
import { IoLogoJavascript } from 'react-icons/io'
import { RiReactjsLine } from 'react-icons/ri'
import { SiPython } from 'react-icons/si'
import { BiCodeBlock } from 'react-icons/bi'

const data = [
  {
    id: 1,
    icon: <IoLogoJavascript />,
    title: 'Modern JavaScript & React',
    desc: 'Expert in ES6+, React, TypeScript, hooks, state management, and component architecture. Builds interactive, scalable SPAs and modern web applications.',
  },
  {
    id: 2,
    icon: <FaCss3 />,
    title: 'HTML/CSS & Styling',
    desc: 'Proficient in HTML5, CSS3, Sass, Tailwind, Bootstrap. Delivers pixel-perfect, mobile-first, responsive designs with GSAP animations.',
  },
  {
    id: 3,
    icon: <AiFillAppstore />,
    title: 'UI/UX & Accessibility',
    desc: 'Creates accessible interfaces (WCAG compliant), optimizes performance, and implements SEO best practices. Improved Lighthouse scores from 65% to 90%+.',
  },
  {
    id: 4,
    icon: <FaWordpress />,
    title: 'WordPress Development',
    desc: 'Built 15+ WordPress sites using Timber/Twig, custom post types, Gutenberg blocks, and custom themes. Specialized in healthcare industry compliance.',
  },
  {
    id: 5,
    icon: <BiCodeBlock />,
    title: 'WordPress Ecosystem',
    desc: 'Expert in Gravity Forms, Contact Form 7, Lazy Blocks, custom plugins, site migrations, and ongoing maintenance for enterprise clients.',
  },
  {
    id: 6,
    icon: <SiPython />,
    title: 'Backend Development',
    desc: 'Experienced with Python, Django, FastAPI, PHP, and REST API integration. Builds secure, scalable backend systems with CI/CD workflows.',
  },
  {
    id: 7,
    icon: <FaDatabase />,
    title: 'Databases & Data',
    desc: 'Works with MySQL, PostgreSQL, and Firebase/Firestore. Designs efficient database schemas and optimizes queries for performance.',
  },
  {
    id: 8,
    icon: <FaGitAlt />,
    title: 'Development Tools',
    desc: 'Proficient with Git/GitHub/GitLab, Vite, Webpack, npm, Node.js, Docker. Uses Lighthouse and GTmetrix for performance monitoring.',
  },
  {
    id: 9,
    icon: <FaFigma />,
    title: 'Design & Collaboration',
    desc: 'Works with Figma, Photoshop, Illustrator to implement pixel-perfect designs. Experienced in Agile/Scrum environments and Jira.',
  },
  {
    id: 10,
    icon: <RiReactjsLine />,
    title: 'Best Practices',
    desc: 'Delivers clean, maintainable code with version control, debugging expertise, and fast execution. Known for minimal rework and attention to detail.',
  },
]

export default data
