
import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  GraduationCap,
  Briefcase,
  Terminal,
  FileText,
  Palette,
  PenTool,
  Image as ImageIcon
} from 'lucide-react';

import profileImg from './assets/image.jpg';
import receptionRobotImg from './assets/receptionrobot.jpg';
import roboSoccerImg from './assets/robosoccer.jpg';
import Python from './assets/python.jpg';
import Django from './assets/django.jpg';
import electricityImg from './assets/electricityusage.jpg';
import pgsSearchImg from './assets/PGS-SearchEngine.jpg';
import pneumoniaImg from './assets/pneumoniadetection.jpg';
import taskmanagement from './assets/taskmanagement.jpg';

// RAN Social Media & Graphic Design Assets
import eventPoster from './assets/content/event.jpg';
import eventPoster2 from './assets/content/event1.jpg';
import poster from './assets/content/poster.jpg';
import poster1 from './assets/content/poster1.jpg';
import poster2 from './assets/content/poster2.jpg';
import poster3 from './assets/content/poster3.jpg';
import vacancyPoster from './assets/content/vacancypost.jpg';

const App = () => {

  // Featured Projects
  const projects = [
    {
      title: "IoT Reception Robot",
      description: "An autonomous robot designed to navigate office environments, greet visitors, and provide information about colleges.",
      technologies: ["Python", "ESP8266", "Motor Driver", "Raspberry Pi"],
      image: receptionRobotImg
    },
    {
      title: "Pneumonia Detection from Chest X-Rays",
      description: "Deep learning project that classifies chest X-rays as Normal or Pneumonia. Compared a CNN built from scratch, DenseNet121 transfer learning, and a Random Forest on DenseNet121 features using accuracy, precision, recall, F1-score and ROC-AUC on a balanced 9,600-image dataset. The CNN is deployed as a local REST API with FastAPI that returns a prediction with a confidence score.",
      technologies: ["Python", "CNN", "DenseNet121", "Random Forest", "FastAPI"],
      link: "https://github.com/AmritaPudasaini/Pneumonia-Detection-from-Chest-X-ray",
      image: pneumoniaImg
    },
    {
      title: "Predicting Daily Electricity Usage in Data Centers",
      description: "Regression project predicting daily electricity usage (MWh) of global data centers from a 126,770-record dataset (2019–2025). Compared Linear, Ridge and Random Forest models with GridSearchCV and 5-fold cross-validation.",
      technologies: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Seaborn"],
      link: "https://github.com/AmritaPudasaini/Predicting-Daily-Electricity-Usage-in-Data-Center-Using-LinearRegression-and-RandomForestRegressor",
      image: electricityImg
    },
    {
      title: "PGS Search Engine (ETL Pipeline)",
      description: "Contributed to the Presidential Graduate School search engine by setting up Apache Airflow for its ETL pipeline, running in Docker containers to schedule and manage data workflows.",
      technologies: ["Python", "Docker", "Apache Airflow", "ETL"],
      link: "https://github.com/AmritaPudasaini/pgs-search-engine/tree/amrita-apache-airflow/ETL/airflow",
      image: pgsSearchImg
    },
    {
      title: "Task Management App",
      description: "A Python-based command-line application for adding, listing, removing, and tracking tasks. Tasks are stored in a JSON file, allowing information to persist between sessions.",
      technologies: ["Python", "Pytest"],
      link: "https://github.com/AmritaPudasaini/CS50-Python/tree/main/124330256/project",
      image: taskmanagement
    },
    {
      title: "Robo Soccer",
      description: "Remote-controlled robotic football players designed and developed for robotic soccer competitions.",
      technologies: ["ESP32", "Motor Driver", "C++", "FlySky FS-i6"],
      link: "https://docs.google.com/document/d/1NYFNa5UDosaGfpm9o_mWTDGs-bvf2d4W8ohXRkB2-Bo/edit?usp=sharing",
      image: roboSoccerImg
    },
    {
      title: "Clustering Political Campaign Using Python",
      description: "Clustering political campaign data from a recent election in Nepal using K-means and DBSCAN unsupervised machine learning algorithms.",
      technologies: ["Python", "K-means", "DBSCAN", "Matplotlib", "Pandas"],
      link: "https://github.com/AmritaPudasaini/Python-Clustering-Political-Campaign",
      image: Python
    },
    {
      title: "Aarogya Health Application (LabResult)",
      description: "Built using Python and Django, this module handles the management and retrieval of patients' lab results through a backend REST API.",
      technologies: ["Python", "Django", "REST API"],
      link: "https://github.com/AmritaPudasaini/Arogya_Backend_LabResult",
      image: Django
    }
  ];

  // Education
  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Presidential Graduate School (Affiliated with Westcliff University)",
      period: "2022–2026",
      description: "Specialized in Artificial Intelligence and Machine Learning. GPA: 3.98/4.0"
    },
    {
      degree: "High School (+2)",
      institution: "National School of Science (NSS)",
      period: "2019–2021",
      description: "Major in Science Stream with focus on Biology. GPA: 2.97/4.0."
    },
    {
      degree: "Secondary Education (10th Grade)",
      institution: "Rehdon Secondary School",
      period: "2011–2019",
      description: "GPA: 3.35/4.0."
    }
  ];

  // Professional Experience
  const experiences = [
    {
      role: "Research and Development Associate, and Robotics Instructor",
      company: "Robotics Association of Nepal (RAN)",
      period: "April 2026 – August 2026",
      points: [
        "Conducted research, design, development, and testing of robotics, embedded systems, and automation projects utilizing sensors, microcontrollers, and AI-based technologies.",
        "Managed social media content creation and planning to promote RAN's activities, programs, workshops, robotics competitions, and achievements across digital platforms.",
        "Created social media posts, captions, promotional content, posters, and graphics to communicate organizational updates and engage online audiences.",
        "Designed visual materials for events, training programs, STEM initiatives, and robotics competitions.",
        "Successfully organized the AI for Good: Robotics for Good Youth Challenge in both Junior and Senior Categories, coordinating event planning, participant management, technical evaluations, and competition execution.",
        "Delivered robotics workshops and practical training sessions through the Ujjwal Education Department at RAN, teaching students electronics, programming, and robotics concepts.",
        "Mentored students in robotics project development, guiding them in problem-solving, programming, circuit design, and prototype implementation.",
        "Performed drone piloting for robotics demonstrations, training sessions, and outreach activities."
      ]
    },
    {
      role: "Research and Development Intern",
      company: "Robotics Association of Nepal (RAN)",
      period: "October 2025 – April 2026",
      points: [
        "Assisted in the design, development, and testing of robotics and embedded system projects, focusing on sensors, microcontrollers, and automation concepts.",
        "Supported research activities by experimenting with algorithms, documenting results, and contributing to prototype development.",
        "Collaborated with team members on hands-on technical projects, gaining practical experience in robotics hardware integration and problem-solving.",
        "Contributed to the organization of inter-school robotics competitions at RAN, taking on roles in event management while also designing and building functional robots for competitions and demonstrations."
      ]
    }
  ];

  // Social Media & Graphic Design Portfolio
  const creativeWorks = [
    {
      image: eventPoster,
      title: "Event Promotion",
      category: "Event Graphics",
      description: "Visual content created for organizational events and activities."
    },
    {
      image: eventPoster2,
      title: "Event Communication",
      category: "Event Graphics",
      description: "Promotional visual material for event communication."
    },
    {
      image: poster,
      title: "Promotional Poster",
      category: "Graphic Design",
      description: "Promotional graphics designed for Robotics Association of Nepal."
    },
    {
      image: poster1,
      title: "Social Media Design",
      category: "Social Media",
      description: "Digital content developed for organizational communication."
    },
    {
      image: poster2,
      title: "Campaign Visual",
      category: "Campaign Design",
      description: "Visual communication material for organizational outreach."
    },
    {
      image: poster3,
      title: "Promotional Graphics",
      category: "Graphic Design",
      description: "Creative visual assets for robotics and STEM initiatives."
    },
    {
      image: vacancyPoster,
      title: "Recruitment Announcement",
      category: "Organizational Communication",
      description: "Recruitment announcement designed for digital publication."
    }
  ];

  // Academic Research and Technical Writing
  const researchPapers = [
    {
      title: "Pneumonia Detection Using Chest X-rays",
      category: "Deep Learning & Computer Vision",
      description: "Research exploring CNN, DenseNet121 transfer learning, and Random Forest approaches for medical image classification, including dataset preparation, model training, and performance evaluation.",
      file: "/documents/pneumonia-detection-paper.pdf",
      tags: ["Deep Learning", "CNN", "DenseNet121", "Model Evaluation"]
    },
    {
      title: "Presidential Graduate School Search Engine",
      category: "Information Retrieval & Data Engineering",
      description: "Technical project documentation covering the search engine's data pipeline, Apache Airflow orchestration, and Docker-based environment.",
      file: "/documents/pgs-search-engine-report.pdf",
      tags: ["Information Retrieval", "ETL", "Apache Airflow", "Docker"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">

            <a href="#home" className="text-xl sm:text-2xl font-bold text-gray-900">
              Amrita Pudasaini
            </a>

            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#experience" className="text-gray-600 hover:text-blue-600 transition-colors">Experience</a>
              <a href="#creative" className="text-gray-600 hover:text-blue-600 transition-colors">Content & Creative</a>
              <a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#education" className="text-gray-600 hover:text-blue-600 transition-colors">Education</a>
            </nav>

            <div className="flex space-x-3 sm:space-x-4">
              <a href="https://github.com/AmritaPudasaini" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-600 hover:text-gray-900">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/amrita-pudasaini-696700259/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-600 hover:text-gray-900">
                <Linkedin size={20} />
              </a>
              <a href="mailto:pudasaineeamrita7@gmail.com" aria-label="Email" className="text-gray-600 hover:text-gray-900">
                <Mail size={20} />
              </a>
            </div>

          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center">

            <div className="md:w-1/2 mb-8 md:mb-0">
              <p className="text-blue-600 font-semibold mb-3">
                AI · ROBOTICS · CONTENT CREATION
              </p>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Hi, I'm <span className="text-blue-600">Amrita Pudasaini</span>
              </h1>

              <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
                AI/ML & Robotics Enthusiast
              </h2>

              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                Passionate about exploring AI and robotics, building
                practical technology solutions, and communicating
                technical ideas through creative content and visual storytelling.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  View My Projects
                </a>

                <a
                  href="#creative"
                  className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Explore Creative Work
                </a>
              </div>
            </div>

            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full overflow-hidden shadow-2xl">
                  <img
                    src={profileImg}
                    alt="Amrita Pudasaini"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-lg">
                  <Code className="text-blue-600" size={24} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">My Journey</h3>

              <p className="text-gray-600 mb-4">
                Hello! I'm Amrita Pudasaini, a technology enthusiast
                with a keen interest in Artificial Intelligence,
                Machine Learning, Robotics, and the Internet of Things.
                I enjoy exploring how emerging technologies can be
                applied to solve real-world problems.
              </p>

              <p className="text-gray-600 mb-6">
                Alongside my technical interests, I enjoy creating
                digital content, designing promotional graphics,
                and communicating technology-related ideas through
                accessible and engaging materials.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  'Python',
                  'Machine Learning',
                  'Deep Learning',
                  'Neural Networks',
                  'Microcontrollers',
                  'Docker',
                  'Apache Airflow',
                  'Drone Piloting',
                  'React',
                  'Networking',
                  'SQL',
                  'HTML',
                  'CSS',
                  'GitHub',
                  'Robotics',
                  'Technical Writing',
                  'Graphic Design',
                  'Social Media Content'
                ].map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-100 rounded-xl p-8">
              <Terminal className="text-blue-600 mb-4" size={32} />

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Technical Skills
              </h3>

              <div className="space-y-4">
                {[
                  { name: 'Microcontrollers', level: 'Intermediate', width: '75%' },
                  { name: 'Hardware & Robotics', level: 'Intermediate', width: '75%' },
                  { name: 'C/C++', level: 'Basic', width: '40%' },
                  { name: 'Python', level: 'Intermediate', width: '70%' }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: skill.width }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Work Experience</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="flex">

                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full">
                    <Briefcase className="text-blue-600" size={20} />
                  </div>
                  <div className="h-full w-0.5 bg-gray-200 ml-6 mt-2"></div>
                </div>

                <div className="ml-6 sm:ml-8 pb-8 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {exp.role}
                    </h3>
                    <span className="text-blue-600 font-medium sm:ml-4">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-lg text-gray-700 mb-3">{exp.company}</h4>

                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content & Creative Portfolio */}
      <section id="creative" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Main Heading */}
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              My Creative Work
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Content & Creative Portfolio
            </h2>

            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>

            <p className="text-gray-600 max-w-2xl mx-auto">
              A collection of my work in social media content creation,
              graphic design, technical research, and communication
              of technology-related topics.
            </p>
          </div>

          {/* Social Media and Graphic Design */}
          <div className="mb-20">

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Palette className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Social Media & Graphic Design
                </h3>
                <p className="text-sm text-gray-500">
                  Robotics Association of Nepal
                </p>
              </div>
            </div>

            <p className="text-gray-600 mb-8 max-w-3xl">
              A selection of promotional posters, social media graphics,
              event announcements, and visual materials created during
              my involvement with Robotics Association of Nepal.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {creativeWorks.map((work, index) => (
                <article
                  key={index}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="h-72 sm:h-80 bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5">
                    <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                      {work.category}
                    </span>

                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {work.title}
                    </h4>

                    <p className="text-sm text-gray-600">
                      {work.description}
                    </p>
                  </div>
                </article>
              ))}

            </div>

            <p className="text-xs text-gray-500 mt-6">
              Selected visual materials created for organizational
              communication and promotional activities at RAN.
            </p>
          </div>

          {/* Technical Writing and Research */}
          <div className="mb-20">

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <FileText className="text-indigo-600" size={24} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Technical Writing & Research
                </h3>
                <p className="text-sm text-gray-500">
                  Academic Research and Technical Documentation
                </p>
              </div>
            </div>

            <p className="text-gray-600 mb-8 max-w-3xl">
              Selected academic research papers and technical project
              documentation demonstrating my ability to research,
              analyze, organize, and communicate complex technical topics.
            </p>

            <div className="grid md:grid-cols-2 gap-8">

              {researchPapers.map((paper, index) => (
                <article
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="bg-red-50 p-3 rounded-lg">
                      <FileText className="text-red-500" size={28} />
                    </div>

                    <span className="text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-full font-medium">
                      Academic Work
                    </span>
                  </div>

                  <p className="text-sm font-medium text-blue-600 mb-2">
                    {paper.category}
                  </p>

                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {paper.title}
                  </h4>

                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {paper.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={paper.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Read Research / Report
                    <ExternalLink size={16} />
                  </a>
                </article>
              ))}

            </div>
          </div>

          {/* Technical Writing and Explainers */}
          <div>

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <PenTool className="text-purple-600" size={24} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Technical Articles & Explainers
                </h3>
                <p className="text-sm text-gray-500">
                  AI, Robotics and Emerging Technologies
                </p>
              </div>
            </div>

            <p className="text-gray-600 mb-8 max-w-3xl">
              I am also developing educational articles that explain
              complex concepts in artificial intelligence, robotics,
              and emerging technologies in clear and accessible language.
            </p>

            <div className="grid md:grid-cols-2 gap-6">

              <article className="bg-white rounded-xl border border-gray-200 p-6">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  Robotics & AI
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-3 mb-3">
                  Understanding Robotic Teleoperation
                </h4>

                <p className="text-gray-600 text-sm leading-relaxed">
                  An introduction to how human operators remotely
                  control robots and how teleoperation contributes
                  to robotics development and AI training.
                </p>

                <span className="inline-block mt-5 text-xs text-gray-500">
                  Article sample – to be published
                </span>
              </article>

              <article className="bg-white rounded-xl border border-gray-200 p-6">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  Artificial Intelligence
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-3 mb-3">
                  How AI Training Data Helps Robots Learn
                </h4>

                <p className="text-gray-600 text-sm leading-relaxed">
                  Exploring the role of data collection, annotation,
                  and model evaluation in developing intelligent
                  robotic systems.
                </p>

                <span className="inline-block mt-5 text-xs text-gray-500">
                  Article sample – to be published
                </span>
              </article>

            </div>
          </div>

        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="bg-gray-300 w-full h-full"></div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View Project
                      <ExternalLink size={16} className="ml-1" />
                    </a>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Education
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
              >
                <div className="flex items-start mb-4">
                  <div className="flex-shrink-0 bg-blue-100 rounded-full p-3 mr-4">
                    <GraduationCap className="text-blue-600" size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-700">{edu.institution}</p>
                  </div>
                </div>

                <div className="text-blue-600 font-medium mb-3">
                  {edu.period}
                </div>

                <p className="text-gray-600">{edu.description}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Let's Work Together
            </h2>

            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              I'm always interested in new opportunities and
              challenging projects. Feel free to reach out
              if you'd like to collaborate!
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:pudasaineeamrita7@gmail.com"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                Send Email
              </a>

              <a
                href="#creative"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors"
              >
                View Creative Portfolio
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center">
            <div className="text-2xl font-bold mb-4">
              Amrita Pudasaini
            </div>

            <p className="text-gray-400 mb-6">
              AI/ML · Robotics · Technical Content Creation
            </p>

            <div className="flex justify-center space-x-6 mb-8">
              <a
                href="https://github.com/AmritaPudasaini"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/amrita-pudasaini-696700259/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={24} />
              </a>

              <a
                href="mailto:pudasaineeamrita7@gmail.com"
                aria-label="Email"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-400 text-sm">
                © 2027 Amrita Pudasaini. All rights reserved.
              </p>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default App;