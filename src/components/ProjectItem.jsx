import React from 'react';
import { useNavigate } from 'react-router-dom';

function ProjectItem({ image, name, id, skills, desc }) {
    const navigate = useNavigate();
    const skillTags = skills.split(',').slice(0, 3).map((skill) => skill.trim());

    return (
        <article
            className='projectItem'
            onClick={() => { navigate("/project/" + id); }}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    navigate("/project/" + id);
                }
            }}
            role="button"
            tabIndex={0}
        >
            <div style={{ backgroundImage: `url(${image})` }} className="bgImage" aria-hidden="true" />
            <div className="project-card-body">
                <h2>{name}</h2>
                <p>{desc}</p>
                <div className="project-tags">
                    {skillTags.map((skill) => (
                        <span key={skill}>{skill}</span>
                    ))}
                </div>
            </div>
        </article>
    )
}

export default ProjectItem
