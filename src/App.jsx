import React, { useEffect, useState } from "react";
import {
  Github, Linkedin, Mail, ExternalLink, Code, GraduationCap,
  Briefcase, Terminal, FileText, Palette, Menu, X, Sun, Moon,
  ArrowUpRight, Sparkles, ChevronLeft, ChevronRight, Maximize2
} from "lucide-react";
import "./App.css";

import profileImg from "./assets/image.jpg";
import receptionRobotImg from "./assets/receptionrobot.jpg";
import roboSoccerImg from "./assets/robosoccer.jpg";
import Python from "./assets/python.jpg";
import Django from "./assets/django.jpg";
import electricityImg from "./assets/electricityusage.jpg";
import pgsSearchImg from "./assets/PGS-SearchEngine.jpg";
import pneumoniaImg from "./assets/pneumoniadetection.jpg";
import taskmanagement from "./assets/taskmanagement.jpg";
import civicaiImg from "./assets/civicai.jpg";

import eventPoster from "./assets/content/event.jpg";
import eventPoster2 from "./assets/content/event1.jpg";
import poster from "./assets/content/poster.jpg";
import poster1 from "./assets/content/poster1.jpg";
import poster2 from "./assets/content/poster2.jpg";
import poster3 from "./assets/content/poster3.jpg";
import vacancyPoster from "./assets/content/vacancypost.jpg";

const projects = [
  {
    title: "CIVICAI – AI-Powered Civic Complaint Management System",
    description: "Developed an AI-powered civic complaint management platform designed for Nepal. The system analyzes citizen-submitted complaints using Natural Language Processing and computer vision to classify complaints, identify urgency, assign priority levels, and detect potential duplicate reports. It integrates MuRIL for multilingual text processing and EfficientNet-B0 for image analysis, with a GIS-based authority dashboard for complaint monitoring and management.",
    technologies: ["Python", "Django REST Framework", "React", "MuRIL", "EfficientNet-B0", "NLP", "Computer Vision", "Machine Learning", "Docker", "GIS"],
    link: "https://github.com/AmritaPudasaini/CivicAI-FinalYearProject",
    image: civicaiImg
  },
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

const education = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "Presidential Graduate School (Affiliated with Westcliff University)",
    period: "2022–2026",
    description: "Specialized in Artificial Intelligence and Machine Learning. GPA: 3.97/4.0"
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

const experiences = [
  {
    role: "Research and Development Associate, and Robotics Instructor",
    company: "Robotics Association of Nepal (RAN)",
    period: "March 2026 – November 2026",
    points: [
      "Conducted research, design, development, and testing of robotics, embedded systems, and automation projects utilizing sensors, microcontrollers, and AI-based technologies.",
      "Managed social media content creation and planning, developing engaging posts to communicate RAN's robotics, AI, STEM activities, programs, and achievements to online audiences.",
      "Designed promotional graphics, posters, and other visual assets for workshops, robotics competitions, training programs, and organizational announcements using graphic design tools.",
      "Successfully organized the AI for Good: Robotics for Good Youth Challenge in both Junior and Senior Categories, coordinating event planning, participant management, technical evaluations, and competition execution.",
      "Delivered 3D designing and printing training and UAV (drone) training and simulation sessions in different government schools, giving students hands-on experience with design tools, 3D printers, and drone operation.",
      "Delivered robotics workshops and practical training sessions through the Ujjwal Education Department at RAN, teaching students and enhancing their understanding of electronics, programming, and robotics concepts.",
      "Mentored students in robotics project development, guiding them in problem-solving, programming, circuit design, and prototype implementation.",
      "Collaborated with educators, industry experts, and team members to promote STEM, Robotics, and Artificial Intelligence education through workshops, competitions, and outreach programs."
    ]
  },
  {
    role: "Research and Development Intern",
    company: "Robotics Association of Nepal (RAN)",
    period: "October 2025 – March 2026",
    points: [
      "Assisted in the design, development, and testing of robotics and embedded system projects, focusing on sensors, microcontrollers, and automation concepts.",
      "Supported research activities by experimenting with algorithms, documenting results, and contributing to prototype development.",
      "Collaborated with team members on hands-on technical projects, gaining practical experience in robotics hardware integration and problem-solving.",
      "Contributed to the organization of inter-school robotics competitions at RAN, taking on roles in event management while also designing and building functional robots for competitions and demonstrations."
    ]
  }
];

const creativeWorks = [
  { image: eventPoster, title: "Event Promotion", category: "Event Graphics", description: "Visual content created for organizational events and activities." },
  { image: eventPoster2, title: "Event Communication", category: "Event Graphics", description: "Promotional visual material for event communication." },
  { image: poster, title: "Promotional Poster", category: "Graphic Design", description: "Promotional graphics designed for Robotics Association of Nepal." },
  { image: poster1, title: "Social Media Design", category: "Social Media", description: "Digital content developed for organizational communication." },
  { image: poster2, title: "Campaign Visual", category: "Campaign Design", description: "Visual communication material for organizational outreach." },
  { image: poster3, title: "Promotional Graphics", category: "Graphic Design", description: "Creative visual assets for robotics and STEM initiatives." },
  { image: vacancyPoster, title: "Recruitment Announcement", category: "Organizational Communication", description: "Recruitment announcement designed for digital publication." }
];

const galleryItems = [
  ...projects.map((project, index) => ({
    image: project.image,
    title: project.title,
    category: "Project",
    description: project.description,
    tags: project.technologies,
    link: project.link,
    key: `project-${index}`
  })),
  ...creativeWorks.map((work, index) => ({
    ...work,
    category: "Creative work · " + work.category,
    tags: [work.category, "Robotics Association of Nepal"],
    key: `creative-${index}`
  }))
];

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

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Creative", "#creative"],
  ["Projects", "#projects"],
  ["Education", "#education"]
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <span className="heading-rule" />
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("amrita-portfolio-theme") || "light";
    } catch {
      return "light";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleGalleryItems = galleryFilter === "All"
    ? galleryItems
    : galleryItems.filter((item) => galleryFilter === "Projects" ? item.key.startsWith("project-") : item.key.startsWith("creative-"));
  const currentGalleryItem = visibleGalleryItems[galleryIndex] || visibleGalleryItems[0];
  const showPreviousGalleryItem = () => setGalleryIndex((index) => (index - 1 + visibleGalleryItems.length) % visibleGalleryItems.length);
  const showNextGalleryItem = () => setGalleryIndex((index) => (index + 1) % visibleGalleryItems.length);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("amrita-portfolio-theme", theme);
    } catch {
      // Theme still works for the current session if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const handleGalleryKeys = (event) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") showPreviousGalleryItem();
      if (event.key === "ArrowRight") showNextGalleryItem();
    };
    window.addEventListener("keydown", handleGalleryKeys);
    return () => window.removeEventListener("keydown", handleGalleryKeys);
  }, [lightboxOpen, visibleGalleryItems.length]);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          Amrita<span>.</span>
        </a>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>

        <div className="header-actions">
          <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title="Toggle theme">
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="icon-button mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span /> Technology · Research · Creative Content</div>
              <p className="hero-kicker">HELLO, I'M AMRITA PUDASAINI</p>
              <h1>Turning complex ideas into <span>meaningful work.</span></h1>
              <h2>AI/ML & Robotics Enthusiast · Technical Content Creator</h2>
              <p className="hero-description">
                I explore artificial intelligence, robotics, and emerging technologies while creating practical solutions and communicating technical ideas through clear content and visual storytelling.
              </p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-secondary" href="#contact">Get in touch</a>
              </div>
              <div className="hero-socials">
                <a href="https://github.com/AmritaPudasaini" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a href="https://www.linkedin.com/in/amrita-pudasaini-696700259/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
                <a href="mailto:pudasaineeamrita7@gmail.com" aria-label="Email"><Mail size={19} /></a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-frame">
                <img src={profileImg} alt="Amrita Pudasaini" />
              </div>
              <div className="floating-note note-top"><Sparkles size={16} /> Curious by nature</div>
              <div className="floating-note note-bottom"><Code size={17} /> AI · Robotics · Ideas</div>
              <div className="portrait-decoration" />
            </div>
          </div>
          <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <span /></a>
        </section>

        <section id="about" className="section section-about">
          <div className="container">
            <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity meets creation." description="A mix of technical exploration, practical problem-solving, and creative communication." />
            <div className="about-grid">
              <div className="about-copy">
                <h3>My journey</h3>
                <p>Hello! I'm Amrita Pudasaini, a technology enthusiast with a keen interest in Artificial Intelligence, Machine Learning, Robotics, and the Internet of Things. I enjoy exploring how emerging technologies can be applied to solve real-world problems.</p>
                <p>Alongside my technical interests, I enjoy creating digital content, designing promotional graphics, and communicating technology-related ideas through accessible and engaging materials.</p>
                <div className="skill-tags">
                  {["Python", "Machine Learning", "Deep Learning", "Neural Networks", "Microcontrollers", "Docker", "Apache Airflow", "Drone Piloting", "React", "Networking", "SQL", "HTML", "CSS", "GitHub", "Robotics", "Technical Writing", "Graphic Design", "Social Media Content"].map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <aside className="skills-panel">
                <div className="panel-icon"><Terminal size={23} /></div>
                <h3>Technical skills</h3>
                <p className="panel-intro">Areas I've worked with and continue to develop.</p>
                {[
                  { name: "Microcontrollers", level: "Intermediate", width: "75%" },
                  { name: "Hardware & Robotics", level: "Intermediate", width: "75%" },
                  { name: "C/C++", level: "Basic", width: "40%" },
                  { name: "Python", level: "Intermediate", width: "70%" }
                ].map((skill) => (
                  <div className="skill-meter" key={skill.name}>
                    <div><span>{skill.name}</span><small>{skill.level}</small></div>
                    <div className="meter-track"><span style={{ width: skill.width }} /></div>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section id="experience" className="section section-muted">
          <div className="container">
            <SectionHeading eyebrow="WHERE I'VE CONTRIBUTED" title="Experience & involvement" description="Research, robotics education, event coordination, and creative communication." />
            <div className="experience-list">
              {experiences.map((exp, index) => (
                <article className="experience-card" key={exp.role}>
                  <div className="experience-marker"><Briefcase size={19} /></div>
                  <div className="experience-content">
                    <div className="experience-topline">
                      <div><span className="experience-index">0{index + 1} / EXPERIENCE</span><h3>{exp.role}</h3><h4>{exp.company}</h4></div>
                      <span className="date-pill">{exp.period}</span>
                    </div>
                    <ul>{exp.points.map((point, i) => <li key={i}>{point}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="creative" className="section">
          <div className="container">
            <SectionHeading eyebrow="TECHNICAL COMMUNICATION" title="Content, research & documentation" description="Academic research and technical documentation, alongside a visual portfolio of my software, AI/ML, robotics, and creative work." />
            <div className="creative-gallery-note">
              <div className="subsection-icon"><Palette size={21} /></div>
              <div>
                <h3>Creative work & project visuals</h3>
                <p>Browse all project images, RAN posters, event graphics, and social media designs in the interactive portfolio gallery.</p>
                <a className="text-link" href="#projects">Explore the visual gallery <ArrowUpRight size={15} /></a>
              </div>
            </div>

            <div className="research-section">
              <div className="subsection-heading">
                <div className="subsection-icon"><FileText size={21} /></div>
                <div><h3>Technical writing & research</h3><p>Academic research and technical documentation</p></div>
              </div>
              <p className="subsection-description">Selected academic research papers and technical project documentation demonstrating my ability to research, analyze, organize, and communicate complex technical topics.</p>
              <div className="research-grid">
                {researchPapers.map((paper) => (
                  <article className="research-card" key={paper.title}>
                    <div className="research-card-top"><div className="document-icon"><FileText size={25} /></div><span>ACADEMIC WORK</span></div>
                    <p className="research-category">{paper.category}</p>
                    <h4>{paper.title}</h4>
                    <p className="research-description">{paper.description}</p>
                    <div className="tag-list">{paper.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <a className="text-link" href={paper.file} target="_blank" rel="noopener noreferrer">Read research / report <ExternalLink size={15} /></a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-muted">
          <div className="container">
            <SectionHeading eyebrow="THE COMPLETE VISUAL COLLECTION" title="Projects & creative gallery" description="Explore project showcases and creative designs in one place. Use the filters, arrows, or thumbnails to browse the collection." />
            <div className="gallery-toolbar">
              <div className="gallery-filters" role="group" aria-label="Filter gallery images">
                {["All", "Projects", "Creative"].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={`gallery-filter ${galleryFilter === filter ? "active" : ""}`}
                    onClick={() => { setGalleryFilter(filter); setGalleryIndex(0); }}
                    aria-pressed={galleryFilter === filter}
                  >{filter}</button>
                ))}
              </div>
              <span className="gallery-count">{String(galleryIndex + 1).padStart(2, "0")} / {String(visibleGalleryItems.length).padStart(2, "0")}</span>
            </div>

            {currentGalleryItem && (
              <div className="portfolio-gallery">
                <div className="gallery-feature">
                  <div className="gallery-main-image">
                    <img key={currentGalleryItem.key} src={currentGalleryItem.image} alt={currentGalleryItem.title} />
                    <span className="gallery-image-category">{currentGalleryItem.category}</span>
                    <button className="gallery-expand" type="button" onClick={() => setLightboxOpen(true)} aria-label="Open image preview" title="View image larger"><Maximize2 size={18} /></button>
                    <button className="gallery-arrow gallery-arrow-left" type="button" onClick={showPreviousGalleryItem} aria-label="Previous image"><ChevronLeft size={23} /></button>
                    <button className="gallery-arrow gallery-arrow-right" type="button" onClick={showNextGalleryItem} aria-label="Next image"><ChevronRight size={23} /></button>
                  </div>
                  <div className="gallery-details">
                    <div>
                      <span className="gallery-kicker">FEATURED VISUAL · {String(galleryIndex + 1).padStart(2, "0")}</span>
                      <h3>{currentGalleryItem.title}</h3>
                      <p>{currentGalleryItem.description}</p>
                      <div className="tag-list gallery-tags">{currentGalleryItem.tags.slice(0, 7).map((tag) => <span key={tag}>{tag}</span>)}</div>
                    </div>
                    {currentGalleryItem.link && <a className="text-link gallery-project-link" href={currentGalleryItem.link} target="_blank" rel="noopener noreferrer">View project <ExternalLink size={15} /></a>}
                  </div>
                </div>
                <div className="gallery-dots" aria-label="Choose gallery image">
                  {visibleGalleryItems.map((item, index) => (
                    <button key={item.key} type="button" className={`gallery-dot ${galleryIndex === index ? "active" : ""}`} onClick={() => setGalleryIndex(index)} aria-label={`Show ${item.title}`} aria-current={galleryIndex === index ? "true" : undefined} />
                  ))}
                </div>
                <div className="gallery-thumbnails" aria-label="Gallery thumbnails">
                  {visibleGalleryItems.map((item, index) => (
                    <button key={item.key} type="button" className={`gallery-thumbnail ${galleryIndex === index ? "active" : ""}`} onClick={() => setGalleryIndex(index)} aria-label={`Show ${item.title}`} aria-pressed={galleryIndex === index}>
                      <img src={item.image} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {lightboxOpen && currentGalleryItem && (
              <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`Image preview: ${currentGalleryItem.title}`} onClick={() => setLightboxOpen(false)}>
                <button className="lightbox-close" type="button" onClick={() => setLightboxOpen(false)} aria-label="Close image preview"><X size={24} /></button>
                <button className="lightbox-arrow lightbox-arrow-left" type="button" onClick={(event) => { event.stopPropagation(); showPreviousGalleryItem(); }} aria-label="Previous image"><ChevronLeft size={28} /></button>
                <img src={currentGalleryItem.image} alt={currentGalleryItem.title} onClick={(event) => event.stopPropagation()} />
                <button className="lightbox-arrow lightbox-arrow-right" type="button" onClick={(event) => { event.stopPropagation(); showNextGalleryItem(); }} aria-label="Next image"><ChevronRight size={28} /></button>
                <p>{currentGalleryItem.title}</p>
              </div>
            )}
          </div>
        </section>

        <section id="education" className="section">
          <div className="container">
            <SectionHeading eyebrow="LEARNING & GROWTH" title="Education" description="The academic foundation behind my technical interests." />
            <div className="education-grid">
              {education.map((edu, index) => (
                <article className="education-card" key={edu.degree}>
                  <div className="education-icon"><GraduationCap size={23} /></div>
                  <span className="education-number">0{index + 1}</span>
                  <h3>{edu.degree}</h3>
                  <p className="education-institution">{edu.institution}</p>
                  <span className="education-period">{edu.period}</span>
                  <p className="education-description">{edu.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-inner">
            <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
            <h2>Let's make something <span>meaningful.</span></h2>
            <p>I'm open to opportunities, collaborations, and challenging projects across technology and creative communication.</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:pudasaineeamrita7@gmail.com">Send me an email <Mail size={17} /></a>
              <a className="button button-outline-light" href="#creative">View creative portfolio</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div><a className="footer-brand" href="#home">Amrita<span>.</span></a><p>AI/ML · Robotics · Technical Content Creation</p></div>
          <div className="footer-socials">
            <a href="https://github.com/AmritaPudasaini" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
            <a href="https://www.linkedin.com/in/amrita-pudasaini-696700259/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
            <a href="mailto:pudasaineeamrita7@gmail.com" aria-label="Email"><Mail size={19} /></a>
          </div>
          <small>© 2027 Amrita Pudasaini. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
