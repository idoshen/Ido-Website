import React from 'react';
import './Home.css';

function Home({isDarkMode}) {

  return (
    <section id="about" className="home animate">
        <div className="home-p-and-buttons">
          <p className='home-p'>Hi, I’m <strong>Ido Shenbach</strong>, a <strong>Software Engineer</strong> at <strong>DriveNets</strong> and a
            <strong> B.Sc. Computer Science</strong> graduate. I develop software for distributed network systems,
            with a focus on reliable cluster coordination, upgrades, and high-availability workflows.
          </p>
          <p className='home-p'>
            I work primarily with <strong>C</strong> and <strong>Python</strong>, and enjoy solving complex systems problems
            across Linux infrastructure, networking, automation, and concurrent software.
          </p>
          <div className="home-buttons">
            <a href="./Ido Shenbach CV.pdf" className={`home-cv-button ${isDarkMode ? 'dark-mode' : 'light-mode'}`} target="_blank" rel="noopener noreferrer">
              <strong>Download CV</strong>
            </a>
            <a className={`home-contact-button ${isDarkMode ? 'dark-mode' : 'light-mode'}`} href='#contact'>
            <strong>Contact</strong>
            </a>
          </div>
        </div>
        <div>
          
        </div>
        <div className="home-image-container">
          <img src='./ido.jpg' alt="Ido Shenbach" className='home-image'></img>
        </div>
    </section>
  );
}

export default Home;
