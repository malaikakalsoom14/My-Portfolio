import { useState, useEffect, useCallback } from "react";
import { FaPenNib, FaCode, FaArrowRight, FaTimes } from "react-icons/fa";

/* ============================= */
/* DESIGN PROJECTS               */
/* ============================= */

const designProjects = [
  {
    id: "dumpster",
    title: "Local Dumpster Rentals",
    description:
      "Complete rebranding of a dumpster rental business website. Gave it a fresh visual identity with a bold navy and orange colour scheme, a quick 3-step quote form, clear service sections and a clean, responsive mobile view.",
    tools: ["Figma", "Rebranding", "UI/UX Design", "Responsive Design"],
    link: "https://local-dumpster-rental.netlify.app",
    cover: "/design/dumpster/cover.jpg",
    rows: [
      [
        { src: "/design/dumpster/included.jpg", type: "wide" },
        { src: "/design/dumpster/mobile.jpg", type: "mobile" }
      ],
      [{ src: "/design/dumpster/footer.jpg", type: "full" }]
    ]
  },
  {
    id: "panther25",
    title: "Panther25 Media",
    description:
      "Designed and built an online store on Wix with the help of AI, for selling a collection of audio recordings. A dark wine-toned theme with elegant typography, product cards, a cart and smooth mobile layouts.",
    tools: ["Wix", "AI Tools", "Store Design", "UI/UX Design"],
    link: "https://panther25-media.netlify.app",
    cover: "/design/panther25/cover.jpg",
    rows: [
      [
        { src: "/design/panther25/products.jpg", type: "wide" },
        { src: "/design/panther25/mobile.jpg", type: "mobile" }
      ]
    ]
  },
  {
    id: "websales",
    title: "Websales Direct",
    description:
      "Redesigned and rebranded an online store that sells business ebooks and video courses. Created a new brand look with a navy and red theme, featured book cards and a clear, modern shopping layout.",
    tools: ["Figma", "Redesign", "Rebranding", "E-commerce UI"],
    link: "https://websales-direct.netlify.app",
    cover: "/design/websales/cover.jpg",
    rows: [
      [
        { src: "/design/websales/featured.jpg", type: "wide" },
        { src: "/design/websales/mobile.jpg", type: "mobile" }
      ]
    ]
  },
  {
    id: "stocksuggestion",
    title: "StockSuggestion",
    description:
      "UI testing and UI improvements for a stock suggestion app that tracks market headlines to show which stocks are in profit and which are in loss. Checked signals, dashboards and tables for clarity and consistency.",
    tools: ["UI Testing", "UI/UX Improvement", "Dashboard UI"],
    link: "https://stock-suggestion.netlify.app",
    cover: "/design/stocksuggestion/cover.jpg",
    rows: [[{ src: "/design/stocksuggestion/signals.jpg", type: "full" }]]
  },
  {
    id: "traders",
    title: "Traders Associated",
    description:
      "Redesigned the website of Traders Associated, a stock suggestion trading platform. Built a cleaner layout with AI sentiment and momentum cards, a new features page and a modern login screen.",
    tools: ["Figma", "Redesign", "UI/UX Design", "Landing Page"],
    link: "https://traders-associated.netlify.app",
    cover: "/design/traders/cover.jpg",
    rows: [
      [
        { src: "/design/traders/features.jpg", type: "half" },
        { src: "/design/traders/login.jpg", type: "half" }
      ]
    ]
  }
];

/* ============================= */
/* DEVELOPMENT PROJECTS          */
/* ============================= */

const devProjects = [
  {
    id: "lesco",
    title: "LESCO Theft Detection",
    description:
      "Modern UI/UX design with an interactive dashboard for electricity theft and anomaly detection, developed using React JS and Vite with responsive layouts and data-driven dashboard components.",
    tools: ["React JS", "Vite", "CSS3", "HTML5", "JavaScript"],
    link: "https://theft-detection-frontend.netlify.app/",
    cover: "/lesco/overview.png",
    rows: [
      [
        { src: "/lesco/daily.png", type: "scroll" },
        { src: "/lesco/scroll.png", type: "scroll" }
      ],
      [
        { src: "/lesco/mobile1.jpeg", type: "mobile" },
        { src: "/lesco/mobile2.jpeg", type: "mobile" }
      ]
    ]
  },
  {
    id: "feane",
    title: "Feane Restaurant Website",
    description:
      "Modern responsive restaurant website developed using HTML, CSS and JavaScript with elegant layouts and smooth UI.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: "https://feane-by-malaika.netlify.app/",
    cover: "/feane/cover.png",
    rows: [
      [
        { src: "/feane/scroll.png", type: "scroll" },
        { src: "/feane/mobile.jpeg", type: "mobile" }
      ]
    ]
  },
  {
    id: "todo",
    title: "Todo List App",
    description:
      "Simple and efficient todo list app built for task management with clean UI and smooth user experience.",
    tools: ["HTML", "CSS", "JavaScript", "React"],
    link: "https://todoslist-by-malaika.netlify.app/",
    cover: "/todos/cover.png",
    rows: [
      [
        { src: "/todos/scroll.png", type: "scroll" },
        { src: "/todos/mobile.jpeg", type: "mobile" }
      ]
    ]
  },
  {
    id: "edgecut",
    title: "Edgecut Interior Website",
    description:
      "Elegant responsive interior website designed with modern layouts and smooth user experience for users.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: "https://edgecut-by-malaika.netlify.app/",
    cover: "/edgecut/cover.png",
    rows: [
      [
        { src: "/edgecut/scroll.png", type: "scroll" },
        { src: "/edgecut/mobile.jpeg", type: "mobile" }
      ]
    ]
  }
];

/* ============================= */
/* ONE PROJECT ROW               */
/* ============================= */

function ProjectRow({ project, index, toolsHeading, isDesign }) {
  const imgClass = {
    scroll: "scroll-img",
    mobile: "mobile-img",
    wide: "scroll-img",
    half: "scroll-img half-img",
    full: "scroll-img full-img"
  };

  return (
    <div
      className={`project-row ${isDesign ? "design-row" : ""}`}
      id={project.id}
    >
      <div className="project-images">
        <img
          src={project.cover}
          alt={`${project.title} cover`}
          className="cover-img"
          loading="lazy"
        />

        {project.rows.map((row, r) => (
          <div className="bottom-images" key={r}>
            {row.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={`${project.title} screen`}
                className={imgClass[img.type]}
                loading="lazy"
              />
            ))}
          </div>
        ))}
      </div>

      <div className="project-details">
        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <h4>{toolsHeading}</h4>

        <div className="tech-stack">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            Live Demo ↗
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================= */
/* FOLDER CARD                   */
/* ============================= */

function Folder({ onOpen, icon, title, subtitle, count, previews }) {
  return (
    <div className="work-folder">
      <span className="folder-tab" aria-hidden="true"></span>

      <span className="folder-previews" aria-hidden="true">
        {previews.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </span>

      <span className="folder-icon">{icon}</span>

      <h3 className="folder-title">{title}</h3>

      <p className="folder-subtitle">{subtitle}</p>

      <div className="folder-footer">
        <span className="folder-count">{count}</span>

        <button type="button" className="folder-btn" onClick={onOpen}>
          View Projects <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

/* ============================= */
/* OPENED FOLDER (POPUP)         */
/* ============================= */

function FolderModal({ title, count, isDesign, projects, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="folder-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        className="folder-close"
        onClick={onClose}
        aria-label="Close folder"
      >
        <FaTimes />
      </button>

      <div
        className="folder-scroll"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
      <div className="folder-sheet">
        <span className="folder-sheet-tab" aria-hidden="true"></span>

        <div className="folder-sheet-head">
          <div>
            <span className="section-number">{count}</span>
            <h2>{title}</h2>
          </div>

        </div>

        <div className="projects-wrapper folder-content">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              isDesign={isDesign}
              toolsHeading={isDesign ? "Design Tools & Focus" : "Tech Stack"}
            />
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

/* ============================= */
/* PROJECTS SECTION              */
/* ============================= */

function Projects() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  const designCount = `${String(designProjects.length).padStart(2, "0")} Projects`;
  const devCount = `${String(devProjects.length).padStart(2, "0")} Projects`;

  return (
    <section className="projects" id="projects">

      <div className="projects-title">

        <span className="section-number">
          04.
        </span>

        <h2>
          My Work
        </h2>

        <p>
          A showcase of my work, blending creativity and technology.
        </p>

      </div>

      <div className="work-folders">
        <Folder
          onOpen={() => setOpen("design")}
          icon={<FaPenNib />}
          title="My Designs"
          subtitle="UI/UX design, redesigns & rebranding"
          count={designCount}
          previews={[
            "/design/websales/cover.jpg",
            "/design/panther25/cover.jpg",
            "/design/dumpster/cover.jpg"
          ]}
        />

        <Folder
          onOpen={() => setOpen("development")}
          icon={<FaCode />}
          title="My Development"
          subtitle="Frontend websites & web apps"
          count={devCount}
          previews={[
            "/todos/cover.png",
            "/feane/cover.png",
            "/lesco/overview.png"
          ]}
        />
      </div>

      {open === "design" && (
        <FolderModal
          title="My Designs"
          count={designCount}
          isDesign
          projects={designProjects}
          onClose={close}
        />
      )}

      {open === "development" && (
        <FolderModal
          title="My Development"
          count={devCount}
          isDesign={false}
          projects={devProjects}
          onClose={close}
        />
      )}

    </section>
  )
}

export default Projects
