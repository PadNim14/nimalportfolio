import React, { useEffect, useState } from 'react';
// import InstagramIcon from '@material-ui/icons/Instagram';
import LinkedInIcon from '@material-ui/icons/LinkedIn';
import GitHubIcon from '@material-ui/icons/GitHub';
import EmailIcon from '@material-ui/icons/Email'
import { YouTube } from '@material-ui/icons';
import "../styles/Footer.css";

function Footer() {
    const [date, setDate] = useState();
    const getYear = () => setDate(new Date().getFullYear());
    useEffect(() => {
        getYear();
    }, []);

    return (
        <footer className='footer'>
            <div className='socialMedia' aria-label='Social links'>
            <a href="https://www.linkedin.com/in/nimal-padmanabhan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <LinkedInIcon />
                    </a>
                    <a href="mailto:nimalpadmanabhan61@gmail.com" aria-label="Email">
                        <EmailIcon />
                    </a>
                    <a href="https://github.com/PadNim14" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <GitHubIcon />
                    </a>
                    <a href='https://www.youtube.com/channel/UCj3RSCL35AQ6rLRACRObSJQ' target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                        <YouTube />
                    </a>
                {/* <InstagramIcon />
                <YouTube /> */}
            </div>
            <p> &copy; {date}  Nimal Padmanabhan</p>
        </footer>
    )
}

export default Footer
