import sundayTable from '../assets/images/sunday-table.png'
import kidsClothesSizes from '../assets/images/kids-clothes-sizes.png'
import type { Project } from '../types/work';

export const projects: Project[] = [
  {
    id: 1,
    category: 'Web Application / Personal project',
    title: 'Recipes collection',
    description:
      'A modern recipe collection web application designed to collect favorite recipes in one place. Built with React, the application uses Supabase for backend and data integration, providing a foundation for managing recipe content. The interface was designed with AI-assisted design tools and implemented as a responsive web experience. The project was deployed on Vercel, combining a modern frontend stack with a cloud-based backend to deliver a complete web application.',
    year: '2026',
    image: sundayTable,
    technologies: ['React', 'CSS', 'Supabase', 'Vercel', 'AI-assisted design'],
    liveUrl: 'https://recipes-collection-ruby.vercel.app/',
    githubUrl: 'https://github.com/Viktorija-Gulb/recipes-collection',
  },
    {
    id: 2,
    category: 'Web Application / Personal project',
    title: 'Kids Clothes Sizes',
    description:
      'Developed a React-based website featuring comprehensive size guides for children\'s clothing, footwear, and accessories. Created structured, easy-to-navigate tables with size measurements, age, height, and weight information to help parents find the right fit. Focused on responsive layouts, clear data presentation, and user-friendly navigation.',
    year: '2020',
    image: kidsClothesSizes,
    technologies: ['React', 'SCSS', 'Responsive'],
    liveUrl: 'https://kids-clothes-sizes.vercel.app/',
    githubUrl: 'https://github.com/Viktorija-Gulb/kids-clothes-sizes',
  },
]