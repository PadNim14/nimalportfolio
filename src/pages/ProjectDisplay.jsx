import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProjectList } from '../helpers/ProjectList';
import GitHubIcon from '@material-ui/icons/GitHub';
import "../styles/ProjectDisplay.css";

function ProjectDisplay() {
    const { id } = useParams();
    const project = ProjectList[id];
    const nav = useNavigate();
    const skillTags = project?.skills.split(',').map((skill) => skill.trim()) || [];
    const goBack = () => {
        nav(-1);
    }

    if (!project) {
        return (
            <main className='page-shell page-shell--center'>
                <p className='eyebrow'>Project</p>
                <h1>Project not found</h1>
                <Link className='text-link' to='/projects'>Back to projects</Link>
            </main>
        );
    }

    return (
        <main className='page-shell project'>
            <button className='back-button' type='button' onClick={goBack}>Back</button>
            <section className='project-detail'>
                <img src={project.image} alt={`${project.name} preview`} />
                <div className='project-detail-copy'>
                    <p className='eyebrow'>Project</p>
                    <h1>{project.name}</h1>
                    <p>{project.desc}</p>
                    <div className='project-tags'>
                        {skillTags.map((skill) => (
                            <span key={skill}>{skill}</span>
                        ))}
                    </div>
                    {project.link !== 'Get permission' ? (
                        <a className='icon-link' href={project.link} target='_blank' rel='noopener noreferrer' aria-label={`View ${project.name} on GitHub`}>
                            <GitHubIcon />
                            <span>View repository</span>
                        </a>
                    ) : (
                        <p className='private-note'>Repository available by permission.</p>
                    )}
                </div>
            </section>
        </main>
    )
}

export default ProjectDisplay;
