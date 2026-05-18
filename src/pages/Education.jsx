import React from 'react';
import '../styles/Education.css';
import PurdueECE from '../assets/purdue-horz.png';
import PurdueDiploma from '../assets/purdue_diploma.pdf'
import GeorgiaTechLogo from '../assets/gatech_long.png'

function Education() {
    return (
        <main className="page-shell">
            <section className="page-heading">
                <p className="eyebrow">Education</p>
                <h1>Computer science, computer engineering, and applied systems work.</h1>
            </section>
            <section className="education-grid">
                <article className="education-card">
                    <img src={GeorgiaTechLogo} alt="Georgia Tech Logo" className="education-logo" />
                    <div>
                        <p className="education-date">Expected Dec 2026</p>
                        <h2>Georgia Institute of Technology</h2>
                        <p className="degree">M.S. Computer Science</p>
                        <p>Specialization: Artificial Intelligence</p>
                        <p>Part-time graduate program for working professionals.</p>
                    </div>
                </article>

                <article className="education-card education-card--purdue">
                    <img src={PurdueECE} alt="Purdue ECE Logo" className="education-logo" />
                    <div>
                        <p className="education-date">May 2023</p>
                        <h2>Purdue University</h2>
                        <p className="degree">B.S. Computer Engineering</p>
                        <p>Concentration: Software Engineering</p>
                        <a href={PurdueDiploma} target="_blank" rel="noopener noreferrer">
                            View Diploma
                        </a>
                    </div>
                </article>
            </section>
        </main>

    );
}

export default Education;
