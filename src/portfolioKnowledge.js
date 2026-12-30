export const portfolioKnowledge = {
  identity: {
    name: 'Okello Elly',
    headline: 'Software Engineering Student | Full-Stack & Mobile Development | AI-Enabled Products | Cloud & DevOps',
    summary:
      'Okello Elly is a Software Engineering student and developer working across web, mobile, AI, and interactive systems. His projects explore practical ideas in education, commerce, energy, sustainability, community, connected devices, traffic analysis, and privacy.',
    availability: 'Open to freelance work, collaborations, contracts, and select projects. Typical response time is 24-48 hours.',
    contact: {
      email: 'okelloelly@zetech.ac.ke',
      phone: '+254 769182575',
      github: 'https://github.com/Elly739',
      linkedin: 'https://www.linkedin.com/in/okello-elly-102788312/'
    }
  },
  education: [
    {
      school: 'Zetech University',
      program: 'Bachelor of Science in Software Engineering',
      period: '2023-2027',
      focus: 'Software architecture, data structures, algorithms, and modern development practices.'
    },
    {
      school: "St. Joseph's School Rapogi",
      program: 'High School',
      period: '2020-2023',
      focus: 'Secondary education with a strong foundation in science subjects.'
    }
  ],
  experience: [
    {
      role: 'AI & Mobile Development Intern',
      organization: 'Momentum Labs',
      period: 'August 2026 – November 2026',
      summary: 'Contributed to AfroNative, an African language-learning platform built with React Native, helping develop mobile-first learning experiences, interactive lessons, and language practice features.'
    },
    {
      role: 'Front-End Engineering Intern',
      organization: 'Flyrank',
      period: 'July 2026',
      summary: 'Built and improved front-end features, interfaces, and user experiences during a front-end engineering internship.'
    },
    {
      role: 'Freelance Developer',
      organization: 'Self-employed',
      period: '2022-Present',
      summary: 'Delivering websites and apps with modern tech and clean code.'
    }
  ],
  skills: [
    'Python',
    'JavaScript',
    'TypeScript',
    'Java',
    'Kotlin',
    'SQL',
    'C#',
    'C',
    'C++',
    'React',
    'React Native',
    'Expo',
    'Next.js',
    'HTML',
    'CSS',
    'Android Studio',
    'Jetpack Compose',
    'Material Design',
    'FastAPI',
    'Flask',
    'REST APIs',
    'Pydantic',
    'API integration',
    'JWT authentication',
    'Role-based access control',
    'MySQL',
    'SQLite',
    'Relational database design',
    'PL/SQL',
    'Firebase',
    'Firestore',
    'Claude API',
    'Generative AI application development',
    'LangGraph',
    'CrewAI',
    'n8n',
    'Zapier',
    'Cloud service models',
    'Deployment models',
    'Containerization',
    'CI/CD',
    'Infrastructure as code',
    'Monitoring',
    'Logging',
    'IAM',
    'Backup and disaster recovery',
    'Git',
    'GitHub',
    'VS Code',
    'Object-oriented programming',
    'Software testing',
    'System design',
    'TCP/IP',
    'VLANs',
    'Routing',
    'Switching',
    'IP addressing',
    'Network automation',
    'Cybersecurity fundamentals',
    'PuLP',
    'CBC',
    'Linear programming',
    'ReportLab',
    'Data-driven reporting'
  ],
  services: [
    'Web development',
    'Backend development',
    'AI solutions',
    'Cloud services',
    'Data engineering',
    'Mobile development',
    'Desktop applications',
    'Technical consulting'
  ],
  projects: [
    {
      name: 'AfroNative',
      category: 'AI and mobile learning',
      role: 'AI & Mobile Development Intern',
      summary:
        'An AI-powered African language learning platform built with React Native, focused on practical, mobile-first language education with native African languages, pronunciation feedback, conversational learning, and interactive lessons.',
      technologies: ['React Native', 'AI', 'mobile development', 'language learning', 'pronunciation feedback'],
      highlights: [
        'Mobile-first learning experiences for native African languages.',
        'Conversational learning and interactive lesson design.',
        'AI-powered pronunciation feedback and practical language education.'
      ]
    },
    {
      name: 'NEXUS IoT',
      category: 'IoT and interactive systems',
      role: 'Builder',
      summary:
        'A software-only smart-home simulator. C++ virtual devices publish MQTT telemetry and subscribe to commands; Mosquitto routes messages, and a Python FastAPI service stores telemetry in SQLite and streams updates over WebSockets to a planned React dashboard. Device-reported state is the source of truth.',
      technologies: ['TypeScript', 'Python', 'C++', 'MQTT', 'Mosquitto', 'FastAPI', 'SQLite', 'WebSockets', 'React'],
      highlights: [
        'Models device telemetry and command flows across virtual devices, a message broker, an API, and a dashboard.',
        'Keeps reported device state authoritative when commands travel back through FastAPI and MQTT.'
      ],
      links: { github: 'https://github.com/Elly739/Nexus-IOT' }
    },
    {
      name: 'RoadSense AI',
      category: 'Computer vision and traffic analysis',
      role: 'Builder',
      summary:
        'A local prototype that turns prerecorded road video into reviewable traffic measurements, including vehicle detection and tracking, directional counts, and calibrated average-speed estimates between measured gates.',
      technologies: ['Python', 'YOLO11n', 'ByteTrack', 'OpenCV', 'JavaScript', 'HTML', 'CSS'],
      highlights: [
        'Reviews tracked vehicles and virtual-line crossings in a local dashboard.',
        'Produces research and planning estimates; results can be affected by missed detections or ID switches and are not certified for enforcement.'
      ],
      links: { github: 'https://github.com/Elly739/roadsense-ai' }
    },
    {
      name: 'Afterglow',
      category: 'Web and event management',
      role: 'Builder',
      summary:
        'A multi-event memory platform whose first milestone provides a responsive Afterglow Studio foundation, Supabase administrator authentication, and owner-isolated event management.',
      technologies: ['TypeScript', 'CSS', 'Supabase', 'PostgreSQL', 'PL/pgSQL'],
      highlights: [
        'Provides an event-management foundation with authenticated administration and owner-scoped event data.'
      ],
      links: { github: 'https://github.com/Elly739/AfterGlow' }
    },
    {
      name: 'HushNote',
      category: 'Android and privacy',
      role: 'Builder',
      summary:
        'An offline-capable personal notes and settings application for Android, built around privacy, simplicity, and user control.',
      technologies: ['Kotlin', 'Android', 'AES encryption', 'SHA-256', 'Offline storage'],
      highlights: [
        'Encrypts notes at rest with AES and uses salted SHA-256 password authentication.'
      ],
      links: { github: 'https://github.com/Elly739/HushNote' }
    },
    {
      name: 'AI-Powered E-Commerce Platform',
      category: 'AI and web',
      role: 'Builder',
      summary:
        'A full-stack e-commerce platform enhanced with AI recommendations, intelligent search, AI shopping assistant, and analytics. Built with React, Node.js, Express, Supabase, and Python FastAPI AI services.',
      technologies: ['React', 'Node.js', 'Express', 'Supabase', 'Python', 'FastAPI', 'PostgreSQL', 'Stripe'],
      highlights: [
        'AI-powered product recommendations and semantic search.',
        'AI shopping assistant chatbot using LLM and embeddings.',
        'Complete e-commerce flow: auth, cart, wishlist, payments, order tracking, and admin analytics dashboard.'
      ],
      links: { github: 'https://github.com/Elly739/AI-Powered-E-Commerce-Platform' }
    },
    {
      name: 'VumaGrid',
      category: 'AI and energy',
      role: 'Founder and Systems Architect',
      summary:
        'An AI-powered Distributed Energy Management System for optimizing electricity usage in commercial buildings.',
      technologies: ['AI', 'data analytics', 'software architecture', 'energy systems'],
      highlights: [
        'Focuses on intelligent energy optimization, predictive decision-making, and operational efficiency.',
        'Integrates renewable energy sources, backup systems, and grid infrastructure concepts.'
      ]
    },
    {
      name: 'SmartWaste',
      category: 'AI and sustainability',
      role: 'Builder',
      summary:
        'A campus-focused smart waste innovation combining QR-based disposal logging, user rewards, and operational data to encourage better disposal habits and improve waste collection visibility. The Star profiled the project and its approach to changing disposal behaviour.',
      technologies: ['Full-stack development', 'JavaScript', 'HTML', 'CSS'],
      highlights: [
        'Uses a QR-based flow and reward points to encourage people to sort and dispose of waste correctly.',
        'Captures bin-use patterns that could help make collection more responsive to demand.',
        'Featured in The Star as a student-led waste-management innovation.'
      ],
      links: {
        github: 'https://github.com/Elly739/Smartwaste.ke',
        press: 'https://www.the-star.co.ke/technology/2026-04-30-from-campus-to-clean-cities-zetech-student-unveils-smartwaste-innovation'
      }
    },
    {
      name: 'Chairman.Official Platform',
      category: 'Leadership and public communication',
      role: 'Builder',
      summary:
        'A polished personal platform for leadership communication, public updates, statements, projects, and storytelling.',
      technologies: ['Next.js', 'branding', 'content architecture'],
      highlights: ['Shows leadership communication and long-term platform thinking.']
    },
    {
      name: 'Leanlight',
      category: 'Edtech',
      role: 'Builder',
      summary: 'Curated learning with progress tracking for students.',
      technologies: ['Node.js', 'Vite', 'HTML', 'CSS', 'JavaScript'],
      highlights: ['Creates a cleaner learning flow with easy navigation and progress cues.']
    },
    {
      name: 'Teachable Machine',
      category: 'AI demo',
      role: 'Developer',
      summary: 'An interactive image classification demo built with Teachable Machine.',
      technologies: ['TensorFlow', 'Machine learning', 'HTML', 'JavaScript'],
      highlights: ['Makes machine learning concepts approachable through a live demo.']
    },
    {
      name: 'My Sim League',
      category: 'Interactive simulation',
      role: 'Builder',
      summary:
        "A football simulation game offering a realistic managerial career across Europe's top 5 leagues.",
      technologies: ['TypeScript', 'CSS', 'JavaScript', 'React'],
      highlights: ['Demonstrates React and TypeScript through interactive product logic.']
    },
    {
      name: 'Nairobi Hidden Gems',
      category: 'Social discovery',
      role: 'Builder',
      summary: 'A Gen Z social discovery app for aesthetic places in Nairobi, available as both a web app and an Android app.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Kotlin', 'XML', 'Android'],
      highlights: ['Lightweight web experience, local discovery, and Android app built with Kotlin and XML.'],
      links: { web: 'https://github.com/Elly739/Nairobi-Hidden-Gems', app: 'https://github.com/Elly739/nairobi-hidden-gems-' }
    },
    {
      name: 'Africa Rise Ecosystem',
      category: 'Edtech and community',
      role: 'Builder',
      summary:
        'A digital growth ecosystem connecting learning, skills, and real-world opportunities for African students and young innovators.',
      technologies: ['TypeScript', 'PLpgSQL', 'JavaScript'],
      highlights: ['Connects education, opportunity, and innovation in an Africa-focused platform.']
    },
    {
      name: 'Campus Pulse',
      category: 'Campus events',
      role: 'Builder',
      summary:
        'A modern platform for university students to discover, submit, and RSVP to campus events, hackathons, and sports — available as a web app and an Android app.',
      technologies: ['TypeScript', 'PLpgSQL', 'CSS', 'JavaScript', 'Kotlin', 'XML', 'Android'],
      highlights: ['Event workflows, community UX, full product structure, and Android mobile app built with Kotlin and XML.'],
      links: { web: 'https://github.com/Elly739/campus-pulse', app: 'https://github.com/Elly739/CampusHub-Student-Portal' }
    }
  ],
  leadership: [
    'Advocates for Human-AI Collaboration.',
    'Builds public-facing leadership and communication platforms.',
    'Explores how technology can shape industries, organizations, and the future of Africa.'
  ],
  communityEngagement: [
    {
      role: 'Alumni Channel Lead — Climate/Sustainability & Education',
      organization: 'Aspire Institute',
      period: 'October 2026 – Present',
      summary: 'Supports alumni engagement and community activities across climate, sustainability, and education channels, encouraging knowledge-sharing, collaboration, and participation.'
    },
    {
      role: 'Community Volunteer Moderator',
      organization: 'Aspire Leaders Program',
      period: '2026',
      summary: 'Supported participant engagement, peer learning, and constructive community interaction across programme cohorts. Contributed to group discussions and helped maintain supportive, collaborative learning environments.'
    }
  ],
  resumeSummary:
    'Okello Elly is a Software Engineering student at Zetech University and a developer working across web, mobile, AI, and interactive systems. His projects explore education, commerce, energy, sustainability, community, connected devices, traffic analysis, and privacy, including NEXUS IoT, RoadSense AI, Afterglow, and HushNote. His experience includes freelance development, a completed front-end internship at Flyrank, and a completed AI and Mobile Development internship at Momentum Labs, where he contributed to AfroNative. He also serves as Alumni Channel Lead for Climate/Sustainability & Education at Aspire Institute and volunteered as a Community Moderator for the Aspire Leaders Program.'
};
