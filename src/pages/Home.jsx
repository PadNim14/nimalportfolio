import React from 'react'
import { Link } from 'react-router-dom';
import profile2 from '../assets/profile-pic.jpg';
import '../styles/Home.css';

const focusAreas = ['AI/ML tooling', 'Full-stack systems', 'Cloud architecture', 'Test modernization'];

function Home() {
    return (
        <main className='home'>
            <section className='hero'>
                <div className='hero-copy'>
                    <p className='eyebrow'>Full-Stack Software Engineer</p>
                    <h1>Nimal Padmanabhan</h1>
                    <p className='hero-summary'>
                        I build reliable web platforms, data workflows, and AI-assisted engineering systems for regulated enterprise environments.
                         I'm passionate about building scalable systems, continuously learning in new domains, and leveraging AI to solve real-world problems. I am open to new challenges and opportunities in full-stack development, security, and AI/ML.
                    </p>
                    <div className='hero-actions' aria-label='Primary links'>
                        <Link to='/#resume'>Resume</Link>
                        <Link to='/#projects'>Projects</Link>
                        <a href='https://www.linkedin.com/in/nimal-padmanabhan/' target='_blank' rel='noopener noreferrer'>LinkedIn</a>
                        <a href='https://github.com/PadNim14' target='_blank' rel='noopener noreferrer'>GitHub</a>
                    </div>
                </div>
                <div className='hero-portrait-wrap'>
                    <img src={profile2} className='homepic' alt='Nimal Padmanabhan' />
                </div>
            </section>

            <section className='focus-strip' aria-label='Focus areas'>
                {focusAreas.map((area) => (
                    <span key={area}>{area}</span>
                ))}
            </section>
        </main>
    )
}

export default Home;
