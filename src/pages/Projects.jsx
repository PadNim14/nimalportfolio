import React from 'react'
import ProjectItem from '../components/ProjectItem'
import '../styles/Projects.css';
import { ProjectList } from '../helpers/ProjectList';

function Projects() {
  return (
    <main className='page-shell projects'>
      <section className="page-heading">
        <p className="eyebrow">Projects</p>
        <h1>Selected software, systems, and product builds.</h1>
      </section>
      <div className='projectList'>
        {ProjectList.map((project, idx) => {
          return (
            <ProjectItem
              key={project.name}
              id={idx}
              name={project.name}
              image={project.image}
              skills={project.skills}
              desc={project.desc}
            />
          )
        })}
      </div>

    </main>
  )
}

export default Projects
