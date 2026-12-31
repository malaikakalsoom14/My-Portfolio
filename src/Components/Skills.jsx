import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiFigma,
  SiWix,
  SiWordpress
} from "react-icons/si";

const skills = [
  { icon: <FaHtml5 />, name: "HTML5", level: 98 },
  { icon: <FaCss3Alt />, name: "CSS3", level: 95 },
  { icon: <FaJs />, name: "JavaScript", level: 80 },
  { icon: <FaReact />, name: "React JSX (Basic Components)", level: 40 },
  { icon: <FaBootstrap />, name: "Bootstrap", level: 85 },
  { name: "Responsive Web Design", level: 90 },
  { icon: <SiTailwindcss />, name: "Tailwind CSS", level: 85 },
  { icon: <FaGitAlt />, name: "Git & GitHub", level: 85 },
  { name: "UI/UX Design", level: 85 },
  { name: "Interactive Dashboards", level: 85 },
  { icon: <SiFigma />, name: "Figma", level: 85 },
  { icon: <SiWix />, name: "Wix", level: 85 },
  { name: "Lovable (AI Vibe Coding)", level: 80 },
  { name: "Adobe", level: 80 },
  { icon: <SiWordpress />, name: "WordPress", level: 70 }
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-title">
        <span className="section-number">
          03
        </span>

        <h2>
          Technical <br />
          Skills
        </h2>
      </div>

      <div className="skills-container">

        {skills.map((skill) => (
          <div className="skill" key={skill.name}>
            <div className="skill-info">
              <span>{skill.icon} {skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="skill-bar">
              <div style={{ width: `${skill.level}%` }}></div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;
