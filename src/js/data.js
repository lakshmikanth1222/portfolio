/* ═══════════════════════════════════════════════════════════════════════
   RESUME DATA — Lakshmikanth Tanuku
   Synced strictly to uploaded resume PDF + verified portfolio links.
   Phone number removed. IEEE CS end date set to May 2026.
   ═══════════════════════════════════════════════════════════════════════ */

export const PROFILE = {
  name: 'Lakshmikanth Tanuku',
  role: 'Software Engineer',
  location: 'Eluru, Andhra Pradesh, India',
  email: 'lakshmikanthtanuku1@gmail.com',
  github: 'https://github.com/lakshmikanth1222',
  linkedin: 'https://www.linkedin.com/in/t-lakshmikanth-63b31827a',
  summary:
    'Computer Science (AI & ML) undergraduate graduating in 2027 with hands-on experience in Python software development, application testing, debugging, and deployment. Built web applications, machine learning solutions, and AI-powered tools using Flask, Streamlit, scikit-learn, and LangChain.'
};

export const PROJECTS = [
  {
    id: 'nba-copilot',
    num: '01',
    year: '2026',
    tag: 'LLM · RAG',
    title: 'NBA AI Accreditation Copilot',
    summary:
      'LLM-powered accreditation assistant built with retrieval-augmented generation (RAG) and a Chroma DB vector store to streamline NBA accreditation documentation and criterion queries.',
    stack: ['Python', 'Streamlit', 'LangChain', 'Chroma DB', 'RAG'],
    github: 'https://github.com/lakshmikanth1222',
    live: 'https://nba-accreditation-agent.streamlit.app/',
    context: 'Built during Emerging Technologies Internship — Edunet Foundation (IBM SkillBuild)',
    highlights: [
      'Engineered an end-to-end RAG pipeline using LangChain and Chroma DB for semantic retrieval across accreditation documents.',
      'Delivered an interactive Streamlit interface enabling natural-language Q&A over complex NBA criteria.',
      'Applied prompt engineering and grounding strategies to improve response accuracy and reduce hallucinations.'
    ]
  },
  {
    id: 'internship-rec',
    num: '02',
    year: '2025',
    tag: 'AI / ML',
    title: 'Smart Internship Recommendation',
    summary:
      'AI-based internship recommendation web application matching user profiles and skills to relevant opportunities through a clean Flask backend and responsive web interface.',
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/lakshmikanth1222/ai_reccomendation_system',
    live: 'https://recommendationintern.vercel.app/',
    context: 'Full-Stack ML Web Application · Deployed on Render & Vercel',
    highlights: [
      'Designed recommendation logic in Python to score and rank internships from user skill inputs.',
      'Built and deployed a Flask-backed web application with responsive HTML/CSS/JavaScript frontend.',
      'Hosted live on Vercel and Render for real-time access.'
    ]
  },
  {
    id: 'email-spam',
    num: '03',
    year: '2025',
    tag: 'NLP · ML',
    title: 'Email Classifier (Spam or Ham)',
    summary:
      'Machine learning classifier leveraging scikit-learn to detect spam emails in real time, wrapped in a lightweight Flask-based web interface.',
    stack: ['Python', 'Flask', 'scikit-learn', 'NLP'],
    github: 'https://github.com/lakshmikanth1222/emailspam',
    live: 'https://emailspam.vercel.app/',
    context: 'Natural Language Processing Application · Deployed on Vercel',
    highlights: [
      'Implemented text preprocessing, vectorization, and supervised classification with scikit-learn.',
      'Exposed instant spam-or-ham inference through a Flask web interface.',
      'Deployed publicly on Vercel.'
    ]
  },
  {
    id: 'weather-web',
    num: '04',
    year: '2024',
    tag: 'WEB · API',
    title: 'Dynamic Weather Update Web App',
    summary:
      'Responsive web application delivering live dynamic weather updates for locations worldwide with clean, fast API-driven rendering.',
    stack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    github: 'https://github.com/lakshmikanth1222/weatherwebapppro',
    live: 'https://lakshmikanth1222.github.io/weatherwebapppro/',
    context: 'Frontend API Integration · Deployed on GitHub Pages',
    highlights: [
      'Consumed live weather telemetry using asynchronous JavaScript fetch requests.',
      'Crafted a clean responsive layout tuned for desktop and mobile browsers.',
      'Deployed via GitHub Pages.'
    ]
  }
];

export const EXPERIENCE = [
  {
    id: 'edunet-ibm',
    num: '01',
    period: 'Jun 2026 – Jul 2026',
    tag: 'AI / LLM INTERNSHIP',
    role: 'Emerging Technologies Intern',
    org: 'Edunet Foundation (IBM SkillBuild)',
    location: 'Remote / India',
    points: [
      'Developed an NBA AI Accreditation Copilot using Python, Streamlit, LangChain, and retrieval-augmented generation (RAG).'
    ],
    details: [
      'Architected an end-to-end RAG pipeline using LangChain and Chroma DB for semantic search over NBA accreditation documents.',
      'Built an interactive Streamlit assistant enabling instant criterion-level Q&A and structured documentation support.',
      'Applied prompt engineering and grounding strategies to improve factual accuracy during evaluation.',
      'Deployed the live web application publicly on Streamlit Community Cloud.'
    ],
    stack: ['Python', 'Streamlit', 'LangChain', 'Chroma DB', 'RAG', 'LLMs'],
    live: 'https://nba-accreditation-agent.streamlit.app/',
    liveLabel: 'Open Live Project ↗'
  },
  {
    id: 'ieee-cs',
    num: '02',
    period: 'Nov 2025 – May 2026',
    tag: 'LEADERSHIP · WEB',
    role: 'Webmaster',
    org: 'IEEE Computer Society (Student Society)',
    location: 'Eluru, Andhra Pradesh',
    points: [
      'Developed an interactive website to publish society event information using HTML, CSS, and JavaScript.',
      'Built Python workflows to manage society data and support event operations.'
    ],
    details: [
      'Designed and maintained the chapter web platform featuring event announcements, schedules, and updates.',
      'Created Python automation workflows to streamline society member data handling and event logistics.',
      'Collaborated with student officers and faculty mentors on digital outreach from Nov 2025 to May 2026.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Workflow Automation'],
    live: null,
    liveLabel: null
  },
  {
    id: 'apssdc',
    num: '03',
    period: 'May 2025 – Jul 2025',
    tag: 'DATA ANALYTICS',
    role: 'Data Analyst Intern',
    org: 'Andhra Pradesh State Skill Development',
    location: 'Online / Andhra Pradesh',
    points: [
      'Conducted cryptocurrency trend analysis using Python, NumPy, Pandas, Matplotlib, Seaborn, and scikit-learn.'
    ],
    details: [
      'Cleaned, normalized, and analyzed historical cryptocurrency time-series datasets using Pandas and NumPy.',
      'Visualized volatility patterns, moving averages, and market correlations with Matplotlib and Seaborn.',
      'Explored predictive trend modeling workflows using scikit-learn.'
    ],
    stack: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'scikit-learn'],
    live: null,
    liveLabel: null
  }
];

export const EDUCATION = {
  period: 'Aug 2023 – Jul 2027 (Expected)',
  degree: 'B.Tech in Computer Science (AI & ML)',
  school: 'Sir C. R. Reddy College of Engineering',
  location: 'Eluru, Andhra Pradesh',
  cgpa: '7.9 / 10'
};

export const CERTIFICATIONS = [
  {
    code: '01',
    issuer: 'HackerRank',
    badge: 'HR',
    kind: 'Skill Certification',
    title: 'Python Certification',
    description: 'Verified proficiency in Python programming — syntax, data structures, algorithms, and problem solving.',
    url: 'https://www.hackerrank.com/certificates/5d17e539a8d5',
    urlLabel: 'Verify Credential',
    accent: '#2ec866'
  },
  {
    code: '02',
    issuer: 'IBM',
    badge: 'IBM',
    kind: 'Credly Badge',
    title: 'AI Fundamentals',
    description: 'Foundational mastery of Artificial Intelligence concepts, machine learning basics, and responsible AI practices.',
    url: 'https://www.credly.com/badges/67771a53-c2ba-4f06-a26c-65454cc0d1fa',
    urlLabel: 'View Badge',
    accent: '#5c8cff'
  },
  {
    code: '03',
    issuer: 'IBM',
    badge: 'IBM',
    kind: 'Credly Badge',
    title: 'Cloud Fundamentals',
    description: 'Core cloud architecture concepts, service models, deployment workflows, and scalable infrastructure fundamentals.',
    url: 'https://www.credly.com/badges/2a6268b5-dd0a-49d1-bbba-8b4d08402564/public_url',
    urlLabel: 'View Badge',
    accent: '#4db8ff'
  },
  {
    code: '04',
    issuer: 'IBM',
    badge: 'IBM',
    kind: 'Credly Badge',
    title: 'Make Agentic AI Work for You',
    description: 'Practical understanding of agentic AI workflows, tool-using LLM systems, and autonomous task orchestration.',
    url: 'https://www.credly.com/badges/5456b532-f6e9-4286-b7f0-6a53017eeb5e/public_url',
    urlLabel: 'View Badge',
    accent: '#ff5529'
  }
];

export const SKILLS = [
  { group: 'Programming', items: ['Python', 'SQL (MySQL)', 'HTML', 'CSS', 'JavaScript'] },
  { group: 'Frameworks & Tools', items: ['Flask', 'FastAPI', 'Streamlit', 'GitHub', 'VS Code', 'Google Colab'] },
  { group: 'Libraries', items: ['NumPy', 'Pandas', 'scikit-learn', 'Matplotlib', 'Seaborn', 'LangChain'] },
  { group: 'Databases & AI', items: ['MySQL', 'Chroma DB', 'Machine Learning', 'LLMs', 'RAG', 'Prompt Engineering', 'MCP (Foundational)'] },
  { group: 'Software Engineering', items: ['Application Development', 'Testing', 'Debugging', 'Deployment', 'Performance Optimization'] }
];
