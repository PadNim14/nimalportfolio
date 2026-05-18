import React from 'react';
import AssociateCloudEngLogo from '../assets/gcp_ace.png';
import ProfessionalCloudArcLogo from '../assets/gcp_pca.png';
import '../styles/Certifications.css';

function Certifications() {
    const certificationsList = [
        {
            name: 'Associate Cloud Engineer', authority: 'Google Cloud', date: 'October 2023',
            logo: AssociateCloudEngLogo,
            link: 'https://google.accredible.com/f886e57d-c667-409d-95ed-4fe5711a258c',
            desc: 'Associate Cloud Engineers deploy applications, monitor operations, and manage enterprise solutions. They use Google Cloud Console and the command-line interface to perform common platform-based tasks to maintain one or more deployed solutions that leverage Google-managed or self-managed services on Google Cloud.'
        },
        {
            name: 'Professional Cloud Architect', authority: 'Google Cloud', date: 'February 2024',
            logo: ProfessionalCloudArcLogo,
            link: 'https://google.accredible.com/ed2d0370-cf91-48aa-a097-ff878aac569a',
            desc: 'Professional Cloud Architects enable organizations to leverage Google Cloud technologies. With a thorough understanding of cloud architecture and Google Cloud, they design, develop, and manage robust, secure, scalable, highly available, and dynamic solutions to drive business objectives.'
        },
        // {
        //     name: 'Azure Fundamentals (AZ-900)', authority: 'Microsoft', date: 'February 2024',
        //     logo: AZ900,
        //     link: 'https://google.accredible.com/f886e57d-c667-409d-95ed-4fe5711a258c',
        //     desc: 'As a candidate for this exam, you\'re a technology professional who wants to demonstrate foundational knowledge of cloud concepts in general and Microsoft Azure in particular. This exam is a common starting point in a journey towards a career in Azure.'
        // },
        
        // Add more certifications as needed
    ];

    return (
        <main className="page-shell">
          <section className="page-heading">
            <p className="eyebrow">Certifications</p>
            <h1>Cloud credentials focused on architecture and operations.</h1>
          </section>
          <section className="certifications-container">
            {certificationsList.map((certification) => (
              <article key={certification.name} className="certification-card">
                <a href={certification.link} target="_blank" rel="noopener noreferrer">
                  <img title='View Certification' src={certification.logo} alt={`${certification.name} badge`} className="certification-logo" />
                </a>
                <div className="certification-info">
                  <p className="certification-date">{certification.date}</p>
                  <h2>{certification.name}</h2>
                  <p className="authority">{certification.authority}</p>
                  <p className="certification-description">{certification.desc}</p>
                </div>
              </article>
            ))}
          </section>
        </main>
      );
}

export default Certifications;
