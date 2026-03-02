'use client';
import React from 'react';
import './SocialMedia.css';

interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

interface SocialMediaProps {
  links?: SocialLink[];
}

export const SocialMedia: React.FC<SocialMediaProps> = ({
  links = [
    { label: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
    { label: 'GitHub', url: 'https://github.com', icon: '◉' },
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'in' }
  ]
}) => {
  return (
    <div className="social-media-container">
      <div className="social-links">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title={link.label}
            aria-label={`Visit our ${link.label} page`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialMedia;
