export const skills = [
  {
    name: "HTML5",
    imageSrc: "./assets/images/html5-icon.png",
    category: "front-end",
  },
  {
    name: "CSS3",
    imageSrc: "./assets/images/css3-icon.png",
    category: "front-end",
  },
  {
    name: "JavaScript",
    imageSrc: "./assets/images/javascript-icon.png",
    category: "front-end",
  },
  {
    name: "Bootstrap5",
    imageSrc: "./assets/images/bootstrap5-icon.png",
    category: "front-end",
  },
  {
    name: "TailwindCSS",
    imageSrc: "./assets/images/tailwind-css-icon.png",
    category: "front-end",
  },
  {
    name: "React",
    imageSrc: "./assets/images/react-icon.png",
    category: "front-end",
  },
  {
    name: "Python",
    imageSrc: "./assets/images/python-icon.png",
    category: "back-end",
  },
  {
    name: "Flask",
    imageSrc: "./assets/images/flask-icon.png",
    category: "back-end",
  },
  {
    name: "Django",
    imageSrc: "./assets/images/django-icon.png",
    category: "back-end",
  },
  {
    name: "Supabase",
    imageSrc: "./assets/images/supabase-icon.png",
    category: "back-end",
  },
  {
    name: "Git",
    imageSrc: "./assets/images/git-icon.png",
    category: "tools",
  },
  {
    name: "GitHub",
    imageSrc: "./assets/images/github-icon.png",
    category: "tools",
  },
  {
    name: "Leaflet JS",
    imageSrc: "./assets/images/leaflet-js-icon.png",
    category: "front-end",
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Urban Steakhouse",
    excerpt:
      "This steakhouse website caters to food enthusiasts and tourists seeking top dining experiences.",
    description:
      "This is a steakhouse restaurant's website created for food enthusiasts looking for amazing dining experiences, tourists looking for the best local restaurants, but it can also be an inspiration for developers as it is built with a modern approach in terms of web design using the latest features of front end development.",
    technologies: [
      {
        technologyName: "HTML5",
        technologyIcon: "/html5-icon.png",
      },
      {
        technologyName: "CSS3",
        technologyIcon: "/css3-icon.png",
      },
      {
        technologyName: "Bootstrap5",
        technologyIcon: "/bootstrap5-icon.png",
      },
    ],
    lightHouseScores: [99, 100, 100, 100],
    links: {
      liveVersion: "https://urban-steakhouse-florin-miron.netlify.app/",
      sourceCode: "https://github.com/FlyBoy1998/urban-steakhouse-restaurant",
    },
    mockups: "urban-steakhouse-mockup.png",
    image: "urban-steakhouse.jpg",
  },
  {
    id: 2,
    title: "Jet-Set-Go",
    excerpt:
      "This is a flights tickets booking website designed to facilitate seamless flight search and booking.",
    description:
      "This is a flights tickets booking website designed to facilitate seamless flight search and booking. The website uses the booking API to provide real-time flight data. Users can search for flights based on their destination, dates, and preferences, and complete bookings through an easy-to-use submission form.",
    technologies: [
      {
        technologyName: "HTML5",
        technologyIcon: "html5-icon.png",
      },
      {
        technologyName: "CSS3",
        technologyIcon: "css3-icon.png",
      },
      {
        technologyName: "Bootstrap5",
        technologyIcon: "bootstrap5-icon.png",
      },
      {
        technologyName: "JavaScript",
        technologyIcon: "javascript-icon.png",
      },
    ],
    lightHouseScores: [92, 95, 96, 91],
    links: {
      liveVersion: "https://jet-set-go-florin-miron.netlify.app/",
      sourceCode: "https://github.com/FlyBoy1998/Jet-Set-Go",
    },
    mockups: "jet-set-go-mockup.png",
    image: "jet-set-go.jpg",
  },
  {
    id: 3,
    title: "CineData",
    excerpt:
      "An IMDb-inspired app to browse, search, and view movie and TV show details with a responsive design.",
    description:
      "This is a web application inspired by IMDb, built to allow users to browse, search, and view detailed information about movies and TV shows. It features a dynamic user interface, a searchable movie database, and responsive design for an optimal experience across devices.",
    technologies: [
      {
        technologyName: "HTML5",
        technologyIcon: "html5-icon.png",
      },
      {
        technologyName: "CSS3",
        technologyIcon: "css3-icon.png",
      },
      {
        technologyName: "Bootstrap5",
        technologyIcon: "bootstrap5-icon.png",
      },
      {
        technologyName: "JavaScript",
        technologyIcon: "javascript-icon.png",
      },
      {
        technologyName: "Python",
        technologyIcon: "python-icon.png",
      },
      {
        technologyName: "Flask",
        technologyIcon: "flask-icon.png",
      },
    ],
    lightHouseScores: [100, 99, 100, 100],
    links: {
      liveVersion: "https://cinedata-app-5c6257798b71.herokuapp.com/",
      sourceCode: "https://github.com/FlyBoy1998/CineData",
    },
    mockups: "cinedata-mockup.png",
    image: "cinedata.jpg",
  },
  {
    id: 4,
    title: "ReLeaf",
    excerpt:
      "A platform for donations and community engagement to support global reforestation - heal the earth",
    description:
      "This is a web application built to support environmental action through community-driven reforestation efforts. The platform features a clean, responsive design that makes it easy to explore updates and contribute toward restoring forests and fighting climate change.",
    technologies: [
      {
        technologyName: "HTML5",
        technologyIcon: "html5-icon.png",
      },
      {
        technologyName: "CSS3",
        technologyIcon: "css3-icon.png",
      },
      {
        technologyName: "Bootstrap5",
        technologyIcon: "bootstrap5-icon.png",
      },
      {
        technologyName: "JavaScript",
        technologyIcon: "javascript-icon.png",
      },
      {
        technologyName: "Python",
        technologyIcon: "python-icon.png",
      },
      {
        technologyName: "Django",
        technologyIcon: "django-icon.png",
      },
    ],
    lightHouseScores: [99, 95, 100, 100],
    links: {
      liveVersion: "https://re-leaf-a6d5eec7dd3a.herokuapp.com/",
      sourceCode: "https://github.com/FlorinMiron98/ReLeaf",
    },
    mockups: "releaf-mockup.png",
    image: "releaf.jpg",
  },
  {
    id: 5,
    title: "GM Solutions",
    inProgress: true,
    excerpt:
      "A responsive website that helps an interior renovation business showcase its expertise, portfolio, and services.",
    description:
      "This project is a modern web application for an interior renovation company, created to strengthen its online presence and attract new clients. It features responsive layouts, reusable React components, client-side routing, and a clean interface that showcases renovation projects, company services, and contact information. The application is built with scalability and maintainability using React, Tailwind CSS, React Router and much more.",
    technologies: [
      {
        technologyName: "HTML5",
        technologyIcon: "html5-icon.png",
      },
      {
        technologyName: "Tailwind CSS",
        technologyIcon: "tailwind-css-icon.png",
      },
      {
        technologyName: "JavaScript",
        technologyIcon: "javascript-icon.png",
      },
      {
        technologyName: "React",
        technologyIcon: "react-icon.png",
      },
      {
        technologyName: "React Router",
        technologyIcon: "react-router-icon.png",
      },
      {
        technologyName: "React Query",
        technologyIcon: "react-query-icon.png",
      },
      {
        technologyName: "Supabase",
        technologyIcon: "supabase-icon.png",
      },
    ],
    lightHouseScores: [73, 100, 100, 92],
    links: {
      liveVersion: "https://gm-solutions-uk.netlify.app/",
      sourceCode: "https://github.com/FlyBoy1998/GM-Solutions",
    },
    mockups: "gm-solutions-mockup.png",
    image: "gm-solutions.jpg",
  },
];

export const lighthouseLabels = [
  {
    id: "performance-chart",
    color: "#00e676",
  },
  {
    id: "accessibility-chart",
    color: "#03a9f4",
  },
  {
    id: "best-practices-chart",
    color: "#ffb428",
  },
  {
    id: "seo-chart",
    color: "#c44dff",
  },
];
