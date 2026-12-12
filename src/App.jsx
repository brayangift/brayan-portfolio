
import {
  ArrowDown,
  ArrowRight,
  Mail,
  MapPin,
  Menu,
  X,
  Code2,
  Database,
  BrainCircuit,
  BriefcaseBusiness,
  Download,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(true);

  // ESCAPE KEY SUPPORT
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (selectedImage) {
          setSelectedImage(null);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      }
    };

    if (selectedImage || selectedProject) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedImage, selectedProject]);

  // AUTOMATIC SCREENSHOT SLIDESHOW
  useEffect(() => {
    if (
      !selectedImage ||
      !selectedProject?.gallery?.length ||
      !isSlideshowPlaying
    ) {
      return;
    }

    const slideshowInterval = window.setInterval(() => {
      setSelectedImage((currentImage) => {
        if (!currentImage) return null;

        const gallery = selectedProject.gallery;

        const currentIndex = gallery.findIndex(
          (item) => item.image === currentImage.image
        );

        const nextIndex = (currentIndex + 1) % gallery.length;

        return gallery[nextIndex];
      });
    }, 5000);

    return () => {
      window.clearInterval(slideshowInterval);
    };
  }, [selectedImage, selectedProject, isSlideshowPlaying]);

  
const projects = [
  {
    number: "01",
    name: "OmniDesk AI Coder",
    category: "Desktop Software / AI",
    description:
      "A centralised computer management environment integrating desktop controls, device monitoring and AI-assisted software development.",
    technologies: ["Python", "Tkinter", "AI", "Desktop Development"],
    status: "In Development",
    icon: BrainCircuit,

    overview:
      "A desktop-based computer management and AI coding environment designed to bring device administration and software development tools into one application.",

    problem:
      "Managing computer systems and software development activities often requires switching between multiple independent applications.",

    objectives: [
      "Centralise computer monitoring and management.",
      "Provide desktop control functionality.",
      "Integrate an AI-assisted coding environment.",
      "Improve access to system information and administration tools."
    ],

    implementation:
      "Developed using Python with a desktop graphical interface. Current development includes device monitoring, desktop controls and an integrated AI Assistant interface.",

    progress:
      "Desktop dashboard and several management interfaces are implemented. Desktop control functionality is undergoing development and testing.",
    
    features: [
      {
        title: "System Monitoring",
        description: "Monitor computer performance, hardware information and system resource usage."
      },
      {
        title: "Process Management",
        description: "View and manage running processes on the computer."
      },
      {
        title: "Desktop Control",
        description: "Access desktop management and computer control functions."
      },
      {
        title: "Connected Devices",
        description: "View connected devices and access device management tools."
      },
      {
        title: "Screen Recording",
        description: "Access screen recording functionality through the central dashboard."
      },
      {
        title: "AI Coding Assistant",
        description: "Use an integrated AI assistant interface to support software development."
      },
      {
        title: "Terminal",
        description: "Access command-line tools for executing computer commands."
      },
      {
        title: "Development Workspace",
        description: "Access a dedicated workspace for development activities."
      }
    ],

    demo: false,

    gallery: [
    {
      title: "Main Dashboard",
      image: "/images/projects/omnidesk/Overview.jpg",
      description: "Provides a central overview of the OmniDesk application and its main management features."
    },
    {
      title: "System Monitoring",
      image: "/images/projects/omnidesk/System_Monitoring.jpg",
      description: "Displays system performance information and resource usage to support computer monitoring."
    },
    {
      title: "Process Management",
      image: "/images/projects/omnidesk/Process_Management.jpg",
      description: "Provides an interface for viewing and managing running computer processes."
    },
    {
      title: "Workspace",
      image: "/images/projects/omnidesk/Workspace.jpg",
      description: "Provides a dedicated workspace for accessing the application's development tools."
    },
    {
      title: "Terminal",
      image: "/images/projects/omnidesk/Terminal.jpg",
      description: "Provides access to a command-line interface for executing system commands."
    },
    {
      title: "Desktop Control",
      image: "/images/projects/omnidesk/Desktop_Control.jpg",
      description: "Provides controls for interacting with and managing the computer desktop."
    },
    {
      title: "Connected Devices",
      image: "/images/projects/omnidesk/Connected_Devices.jpg",
      description: "Displays connected devices and provides an interface for device management."
    },
    {
      title: "Screen Recording",
      image: "/images/projects/omnidesk/Screen_Recording.jpg",
      description: "Provides an interface for accessing and managing screen recording functionality."
    },
    {
      title: "AI Assistant",
      image: "/images/projects/omnidesk/AI_Assistant.jpg",
      description: "Provides an integrated AI assistant interface for supporting coding and development tasks."
    }
  ]
    },

  {
    number: "02",
    name: "TradeHub",
    category: "Financial Technology",
    description:
      "A Forex trading platform designed around market data integration, trading infrastructure and financial information management.",
    technologies: ["Django", "Python", "PostgreSQL", "Twelve Data API"],
    status: "In Development",
    icon: Code2,

    overview:
      "A web-based financial technology platform being developed to support Forex market information and trading-related operations.",

    problem:
      "Traders need a centralised environment for accessing financial market information and managing trading activities.",

    objectives: [
      "Integrate live Forex market information.",
      "Build secure user authentication.",
      "Develop a structured trading infrastructure.",
      "Support future expansion into cryptocurrency markets."
    ],

    implementation:
      "Built around Django and PostgreSQL, with Twelve Data integration for Forex market prices. JWT authentication and instrument management have been implemented.",

    progress:
      "Backend authentication, Forex instrument management and scheduled market price synchronization are working. The broader trading platform remains under development.",

    demo: false
  },

  {
    number: "03",
    name: "Baraka Dental Clinic SaaS",
    category: "Healthcare Technology",
    description:
      "A multi-clinic dental management platform designed to support patient records and clinic operations.",
    technologies: ["Django", "Python", "PostgreSQL", "React (Planned)"],
    status: "In Development",
    icon: Database,

    overview:
      "A planned multi-clinic software platform for managing dental clinic operations under a shared ownership structure.",

    problem:
      "Managing multiple dental clinics can create difficulties in organising patient information and coordinating clinic operations.",

    objectives: [
      "Support multiple dental clinic locations.",
      "Organise patient records.",
      "Support appointment management.",
      "Provide a foundation for centralised clinic administration."
    ],

    implementation:
      "The backend is being developed using Django and PostgreSQL. A React-based frontend is planned.",

    progress:
      "Backend development is underway. The React frontend and broader clinic management features remain in development.",

    demo: false
  },

  {
    number: "04",
    name: "MiniHub",
    category: "Application Development",
    description:
      "A mini-application ecosystem built around a Django backend and PostgreSQL database.",
    technologies: ["Python", "Django", "PostgreSQL", "Android"],
    status: "In Development",
    icon: Code2,

    overview:
      "An application ecosystem being developed to connect Android-based functionality with a centralised backend.",

    problem:
      "Independent applications can require separate backend services and data management systems.",

    objectives: [
      "Develop a centralised application backend.",
      "Connect Android applications to backend services.",
      "Organise application data using PostgreSQL.",
      "Establish a foundation for expanding the application ecosystem."
    ],

    implementation:
      "The project uses Django and PostgreSQL for backend development, with Android as the mobile application platform.",

    progress:
      "Backend and database development are underway. The broader application ecosystem remains in development.",

    demo: false
  }
];

  const skills = [
    { name: "Python", category: "Programming" },
    { name: "Django", category: "Backend Development" },
    { name: "React", category: "Frontend Development" },
    { name: "PostgreSQL", category: "Database Management" },
    { name: "MATLAB", category: "Computational Analysis" },
    { name: "HTML & PHP", category: "Web Development" },
    { name: "Power BI", category: "Data Analytics" },
    { name: "QGIS", category: "Geospatial Analysis" }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          BO<span>.</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="nav-contact">
          Let's Talk <ArrowUpRightIcon />
        </a>
      </header>

      {/* HERO */}
      <main>
        <section id="home" className="hero section-container">

          <div className="hero-content">

            <div className="availability">
              <span className="availability-dot"></span>
              SOFTWARE DEVELOPER & DATA SCIENTIST
            </div>

            <h1>
              Building Technology.
              <br />
              Transforming <span>Data.</span>
            </h1>

            <p className="hero-description">
              I'm Brayan Ochieng Otieno, an Applied Computer Science
              graduate passionate about software engineering, data
              science and developing technology-driven solutions
              to real-world problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowRight size={18} />
              </a>
              <a href="contact" className="secondary-button">
                Get in Touch 
              </a>

              <a
                href="/documents/Brayan_Ochieng_Otieno_CV.pdf"
                className="secondary-button"
                download="Brayan_Ochieng_Otieno_CV.pdf"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
  

            <div className="hero-location">
              <MapPin size={16} />
              Nairobi, Kenya
              <span className="location-divider">/</span>
              Available for opportunities
            </div>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/brayan-otieno-73557a1ba"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness size={19} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={19} />
              </a>

              <a href="mailto:otienobrayan04@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>

          </div>
          
          <div className="hero-visual">

            <div className="portrait-glow"></div>

            <div className="portrait-frame">
              <img
                src="/images/profile.jpg"
                alt="Brayan Ochieng Otieno - Software Developer and Data Scientist"
              />
            </div>

            <div className="education-card">
              <strong>Applied Computer Science</strong>
              <span>Chuka University · 2018–2022</span>
            </div>

            <div className="hero-decoration">BO.</div>

          </div>


          <a href="#about" className="scroll-indicator">
            <ArrowDown size={17} />
            SCROLL TO EXPLORE
          </a>

        </section>

        {/* ABOUT */}
        <section id="about" className="content-section section-container">

          <div className="section-heading">
            <span className="eyebrow">01 / ABOUT ME</span>
            <h2>Technology with <span>purpose.</span></h2>
          </div>

          <div className="about-grid">

            <div className="about-intro">
              <h3>
                I build, analyse and create solutions through technology.
              </h3>

              <p>
                My academic foundation in Applied Computer Science,
                combined with professional experience in IT support,
                security operations and administrative coordination,
                has shaped my approach to solving technical and
                operational challenges.
              </p>

              <p>
                I am particularly interested in software development,
                data science, database systems and the application
                of technology to practical problems.
              </p>

              <a href="#contact" className="text-link">
                Let's work together <ArrowRight size={17} />
              </a>
            </div>

            <div className="about-highlights">
              <div className="highlight-card">
                <Code2 />
                <h4>Software Development</h4>
                <p>Building applications and digital solutions.</p>
              </div>

              <div className="highlight-card">
                <Database />
                <h4>Data & Analytics</h4>
                <p>Working with information to generate insights.</p>
              </div>

              <div className="highlight-card">
                <BrainCircuit />
                <h4>Problem Solving</h4>
                <p>Applying analytical and computational thinking.</p>
              </div>

              <div className="highlight-card">
                <BriefcaseBusiness />
                <h4>Professional Experience</h4>
                <p>Technical, operational and administrative experience.</p>
              </div>
            </div>

          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="content-section section-container">

          <div className="section-heading">
            <span className="eyebrow">02 / TECHNICAL EXPERTISE</span>
            <h2>My technical <span>toolkit.</span></h2>
            <p>
              Technologies and tools across software development,
              databases and analytical computing.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-symbol">
                  <Code2 size={20} />
                </span>
                <div>
                  <h4>{skill.name}</h4>
                  <span>{skill.category}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="skills-note">
            Skills are presented as areas of practical exposure and
            professional development, rather than proficiency rankings.
          </p>

        </section>

        {/* PROJECTS */}
        <section id="projects" className="content-section section-container">

          <div className="section-heading">
            <span className="eyebrow">03 / SELECTED PROJECTS</span>
            <h2>Ideas becoming <span>reality.</span></h2>
            <p>
              A selection of software and technology projects
              currently being developed.
            </p>
          </div>

          <div className="projects-grid">

            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article
                  className="project-card"
                  key={project.number}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >

                  <div className="project-top">
                    <span className="project-number">
                      / {project.number}
                    </span>
                    <ProjectIcon size={27} />
                  </div>

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="technology-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="project-status">
                      <span></span>
                      {project.status}
                    </span>
                    <span className="project-label">View Details →</span>
                  </div>

                </article>
              );
            })}

          </div>
        </section>

        {selectedProject && (
          <div
            className="project-modal-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={22} />
              </button>

              <span className="project-category">
                {selectedProject.category}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.name}
              </h2>

              <span className="project-status">
                <span></span>
                {selectedProject.status}
              </span>

              <div className="project-detail-section">
                <h3>Project Overview</h3>
                <p>{selectedProject.overview}</p>
              </div>

              <div className="project-detail-section">
                <h3>Problem Being Addressed</h3>
                <p>{selectedProject.problem}</p>
              </div>

              <div className="project-detail-section">
                <h3>Project Objectives</h3>
                <ul>
                  {selectedProject.objectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>

              <div className="project-detail-section">
                <h3>Technologies</h3>
                <div className="technology-tags">
                  {selectedProject.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="project-detail-section">
                <h3>Implementation</h3>
                <p>{selectedProject.implementation}</p>
              </div>

              {selectedProject.features && (
                <div className="project-detail-section">
                  <h3>Key Features</h3>

                  <div className="project-features-grid">
                    {selectedProject.features.map((feature) => (
                      <div className="project-feature-card" key={feature.title}>
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-detail-section">
                <h3>Development Progress</h3>
                <p>{selectedProject.progress}</p>
              </div>

              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div className="project-detail-section">
                  <h3>Application Screenshots</h3>
                  <p>
                    Explore the different interfaces and features of this application.
                  </p>

                  <div className="project-gallery">
                    {selectedProject.gallery.map((item) => (
                      <button
                        type="button"
                        className="project-gallery-item"
                        key={item.title}
                        onClick={() => setSelectedImage(item)}
                      >
                        <img src={item.image} alt={item.title} />

                        <div className="project-gallery-caption">
                          <span>{item.title}</span>
                          <p>{item.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-detail-section">
                <h3>Live Demonstration</h3>
                <p>
                  {selectedProject.demo
                    ? "A demonstration is available."
                    : "A public demonstration is not yet available. This project is currently under development."}
                </p>
              </div>

              {selectedImage && (
                <div
                  className="image-preview-overlay"
                  onClick={() => setSelectedImage(null)}
                >
                  <div
                    className="image-preview-content"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="image-preview-close"
                      onClick={() => setSelectedImage(null)}
                      aria-label="Close image preview"
                    >
                      <X size={24} />
                    </button>

                    <div className="image-preview-navigation">
                      <button
                        type="button"
                        className="image-preview-nav-button"
                        onClick={() => {
                          const gallery = selectedProject.gallery;
                          const currentIndex = gallery.findIndex(
                            (item) => item.image === selectedImage.image
                          );

                          const previousIndex =
                            (currentIndex - 1 + gallery.length) % gallery.length;

                          setSelectedImage(gallery[previousIndex]);
                        }}
                        aria-label="Previous screenshot"
                      >
                        ‹
                      </button>

                      <img
                        key={selectedImage.image}
                        className="image-preview-slide"
                        src={selectedImage.image}
                        alt={selectedImage.title}
                      />

                      <button
                        type="button"
                        className="image-preview-nav-button"
                        onClick={() => {
                          const gallery = selectedProject.gallery;
                          const currentIndex = gallery.findIndex(
                            (item) => item.image === selectedImage.image
                          );

                          const nextIndex = (currentIndex + 1) % gallery.length;

                          setSelectedImage(gallery[nextIndex]);
                        }}
                        aria-label="Next screenshot"
                      >
                        ›
                      </button>
                    </div>

                    <h3>{selectedImage.title}</h3>
                    <p className="image-preview-description">
                      {selectedImage.description}
                    </p>

                    <div className="slideshow-controls">
                      <button
                        type="button"
                        className="slideshow-play-button"
                        onClick={() => setIsSlideshowPlaying((playing) => !playing)}
                      >
                        {isSlideshowPlaying ? "Pause Slideshow" : "Play Slideshow"}
                      </button>
                    </div>

                    <div className="slideshow-counter">
                      {selectedProject.gallery.findIndex(
                        (item) => item.image === selectedImage.image
                      ) + 1}
                      {" / "}
                      {selectedProject.gallery.length}
                    </div>

                    <div className="slideshow-progress">
                      <div
                        className="slideshow-progress-fill"
                        style={{
                          width: `${
                            ((selectedProject.gallery.findIndex(
                              (item) => item.image === selectedImage.image
                            ) + 1) /
                              selectedProject.gallery.length) *
                            100
                          }%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}


        {/* EXPERIENCE */}
        <section id="experience" className="content-section section-container">

          <div className="section-heading">
            <span className="eyebrow">04 / PROFESSIONAL JOURNEY</span>
            <h2>Experience that <span>matters.</span></h2>
          </div>

          <div className="timeline">

            <div className="timeline-item">
              <span className="timeline-date">AUG 2026 – PRESENT</span>
              <div>
                <h3>Personal Assistant to a Political Advisor</h3>
                <h4>Political Advisor's Office</h4>
                <p>
                  Administrative coordination, information management,
                  digital documentation, reporting and professional
                  communication.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">OCT 2024 – AUG 2026</span>
              <div>
                <h3>Security Controller</h3>
                <h4>Riley Falcon Security Services</h4>
                <p>
                  Real-time alarm monitoring, CCTV surveillance,
                  incident reporting, geolocation tracking and
                  operational coordination.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">JAN 2024 – SEP 2024</span>
              <div>
                <h3>Technology and Branding Services Specialist</h3>
                <h4>cTech Solutions, Thika</h4>
                <p>
                  IT support, hardware and software troubleshooting,
                  system configuration and digital literacy training.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">MAY 2022 – NOV 2022</span>
              <div>
                <h3>Internet and Data Security Officer</h3>
                <h4>North Gem Sports Consortium</h4>
                <p>
                  Network infrastructure, data protection, technical
                  support, backup operations and system administration.
                </p>
              </div>
            </div>

          </div>

          <div className="education-card">
            <span className="eyebrow">ACADEMIC FOUNDATION</span>
            <h3>Bachelor of Science in Applied Computer Science</h3>
            <p>Chuka University · 2018–2022</p>
          </div>

        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section section-container">

          <span className="eyebrow">05 / LET'S CONNECT</span>

          <h2>
            Have an idea?
            <br />
            Let's build something <span>meaningful.</span>
          </h2>

          <p>
            I welcome opportunities in software development,
            data science, technology consulting and collaborative projects.
          </p>

          <a
            href="mailto:otienobrayan04@gmail.com"
            className="primary-button"
          >
            Start a Conversation <ArrowRight size={18} />
          </a>

          <div className="contact-details">
            <a href="mailto:otienobrayan04@gmail.com">
              <Mail size={17} />
              otienobrayan04@gmail.com
            </a>

            <a href="tel:+254791804885">
              +254 791 804 885
            </a>

            <a
              href="https://wa.me/254791804885"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} />
              WhatsApp: +254 791 804 885
            </a>

            <span>
              <MapPin size={17} /> Nairobi, Kenya
            </span>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a href="#home" className="brand">
          BO<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Brayan Ochieng Otieno.
          All rights reserved.
        </p>

        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/brayan-otieno-73557a1ba"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={19} />
          </a>
          <a href="mailto:otienobrayan04@gmail.com" aria-label="Email">
            <Mail size={19} />
          </a>
        </div>
      </footer>

    </div>
  );
}

function ArrowUpRightIcon() {
  return <ExternalLink size={15} />;
}

export default App;
