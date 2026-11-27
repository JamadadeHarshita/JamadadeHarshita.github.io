import React from "react";
import '../assets/styles/Publications.scss';
import ietCover from '../assets/images/iet-software.jpg';

interface Publication {
  year: string;
  title: string;
  venue: string;
  cover: string;
  link: string;
}

const publications: Publication[] = [
  {
    year: "2026",
    title: "Fusing General and Domain-Specific Transformers for Fine-Grained Emotion Detection",
    venue: "IET Software, Wiley",
    cover: ietCover,
    link: "https://doi.org/10.1049/sfw2/5612036",
  },
];

function Publications() {
  return (
    <div className="container" id="publications">
      <div className="publications-container">
        <h1>Publications.</h1>
        <div className="publications-list">
          {publications.map((pub: Publication, index: number) => (
            <a
              className="publication-row"
              key={index}
              href={pub.link}
              target="_blank"
              rel="noreferrer"
            >
              <img src={pub.cover} alt={pub.venue} className="publication-cover" />
              <div className="publication-info">
                <span className="publication-year">{pub.year}</span>
                <h3>{pub.title}</h3>
                <p>{pub.venue}</p>
                <div className="publication-meta">
                  <span className="publication-badge">Published</span>
                  <span className="publication-badge">Open Access</span>
                </div>
              </div>
              <span className="publication-link">Read paper →</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Publications;
