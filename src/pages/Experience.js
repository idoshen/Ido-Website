import React, { useEffect, useState } from 'react';
import './Experience.css';

function Experience({ isDarkMode }) {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(intervalId);
  }, []);

  const monthsAtDriveNets = Math.max(
    0,
    (currentDate.getFullYear() - 2025) * 12 + currentDate.getMonth() - 6
  );
  const yearsAtDriveNets = Math.floor(monthsAtDriveNets / 12);
  const remainingMonths = monthsAtDriveNets % 12;
  const experienceDuration = [
    yearsAtDriveNets > 0 && `${yearsAtDriveNets} ${yearsAtDriveNets === 1 ? 'year' : 'years'}`,
    remainingMonths > 0 && `${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`,
  ].filter(Boolean).join(', ') || 'Less than a month';

  return (
    <section id="experience" className="experience animate">
      <div className="experience-heading">
        <p className="section-eyebrow">Experience</p>
        <h1>Software Engineer</h1>
        <div className="experience-meta">
          <strong>DriveNets</strong>
          <span>Infrastructure Group · CMC Team</span>
        </div>
      </div>

      <div className="experience-card">
        <div className="experience-summary">
          <p>
            I develop software that coordinates nodes in DriveNets’ distributed network operating system,
            enabling them to operate as a single, reliable network system.
          </p>
          <div className="experience-period">
            <span className="experience-date">July 2025 - Present</span>
            <span className="experience-tenure">{experienceDuration}</span>
          </div>
        </div>

        <ul className="experience-list">
          <li>Build multithreaded C software for cluster version management, upgrades, and high availability.</li>
          <li>Develop internal and external RPCs and northbound management interfaces with Python.</li>
          <li>Apply in-depth networking knowledge to diagnose connectivity issues and design and develop link-redundancy mechanisms across control and fabric backplanes.</li>
          <li>Write automated tests to validate distributed system behavior and operational workflows.</li>
        </ul>

        <div className="experience-tags" aria-label="Technologies used">
          {['C', 'Python', 'Linux', 'Git', 'Jenkins', 'Docker', 'Docker Swarm', 'AWS'].map((tag) => (
            <span key={tag} className={`experience-tag ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
