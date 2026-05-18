// Experience.js

import React from 'react';
import WellsLogo from '../assets/wf.png';
import '../styles/Experience.css';

const ExperienceCard = ({ position, location, duration, points }) => (
  <div className='experience-item'>
    <div className='work-card'>
      <div className='work-card-header'>
        <img src={WellsLogo} alt='Wells Fargo Logo' className='work-logo' />
        <div>
          <h2 className='work-h2'>Wells Fargo</h2>
          <p className='location'>{location}</p>
        </div>
      </div>
      <div className='card-body'>
        <p className='position'>{position}</p>
        <p className='duration'>{duration}</p>
        <ul className='points'>
          {points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
        {/* Add more details about your experience */}
      </div>
    </div>
  </div>
);

function Experience() {
  return (
    <main className='page-shell experience'>
      <section className="page-heading">
        <p className="eyebrow">Experience</p>
        <h1>Enterprise engineering across data platforms, AI workflows, and frontend modernization.</h1>
      </section>
      <ExperienceCard
        position='Full-Stack Software Engineer'
        location='San Francisco, California'
        duration='July 2023 - Present'
        points={[
            'Modernized a data lineage platform managing millions of loan and mortgage records by refactoring legacy MVC pages into modular C# REST APIs and Angular components, improving scalability and maintainability.',
            'Standardized LLM-assisted migration workflows by creating reusable Markdown templates and playbooks with GitHub Copilot and MCP servers, accelerating legacy page modernization across multiple engineers.',
            'Supported Azure WebJobs-driven Manual Adjustments workflows for a loan data repository, ensuring reliable asynchronous processing of data corrections and operational updates.',
            'Built reusable UI modules in Angular and TypeScript to standardize frontend patterns and accelerate feature development across teams.',
            'Led the migration from an outdated Cucumber-based framework to Python Playwright to modernize test infrastructure and improve end-to-end test reliability.',
            'Collaborated closely with product, design, QA, security, and offshore engineering partners to ship well-tested, user-focused features in Agile delivery cycles.',
            'Worked on production systems within a regulated financial environment, collaborating with security and compliance partners to meet enterprise standards.'
          ]}
      />
      <ExperienceCard
        position='Software Engineering Intern'
        location='San Francisco, California'
        duration='June 2022 - August 2022'
        points={[
            'Developed a Spring Boot service using Java to modernize internal HTTP request workflows and expose REST APIs for downstream consumers.',
            'Utilized MARS (massive archival and retrieval system) to generate XML-based statements to PDF and interactive file formats.',
            'Supported feature rollout through testing, documentation, and coordination with cross-functional stakeholders.'
          ]}
      />
      {/* Add more experience items as needed */}
    </main>
  );
}

export default Experience;
