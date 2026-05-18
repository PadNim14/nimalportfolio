import React from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import resume from '../assets/resume.pdf';
import '../styles/Resume.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

function Resume() {
    return (
        <main className='page-shell resume-page'>
            <section className='page-heading'>
                <p className='eyebrow'>Resume</p>
                <h1>Full-stack engineering, AI workflows, and cloud systems.</h1>
                <a className='primary-link' href={resume} target='_blank' rel='noreferrer'>Open PDF Resume</a>
            </section>
            <div className='resume'>
                <Document file={resume} options={{workerSrc: "/pdf.worker.js"}}>
                    <Page pageNumber={1} />
                </Document>
            </div>
        </main>
    )
}

export default Resume
