import { useState } from "react";
import { techStack } from "../data/portfolioData";

const Skills = () => {
  const [activeTab, setActiveTab] = useState("Frontend");

  const activeSkills = techStack.find((tab) => tab.category === activeTab);

  return (
    <section id="skills" className="tech-section">
      <div className="tech-container">
        <h2 className="tech-title">
  Technical Skills
</h2>

        <p className="tech-subtitle">
          Technologies I've worked with across frontend, backend, and tooling.
        </p>

        <div className="tech-tabs">
          {techStack.map((tab) => (
            <button
              key={tab.category}
              onClick={() => setActiveTab(tab.category)}
              className={`tech-tab ${
                activeTab === tab.category ? "active" : ""
              }`}
            >
              <span>{tab.icon}</span>
              {tab.category}
            </button>
          ))}
        </div>

        <div className="tech-grid">
          {activeSkills.skills.map((skill, index) => (
            <div className="tech-card" key={index}>
              <div className="tech-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;