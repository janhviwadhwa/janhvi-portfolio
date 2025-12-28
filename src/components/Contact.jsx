import React from 'react';
import githubIcon from '../assets/githublogo.png';
import linkedinIcon from '../assets/linkdinlogo.png';
import leetcodeIcon from '../assets/leetcodelogo.png';
import instagramIcon from '../assets/instagramlogo.png';
import youtubeIcon from '../assets/youtubelogo.png';

function Contact() {
  const socialLinks = [
    {
      name: "Github",
      url: "https://github.com/janhviwadhwa",
      icon: githubIcon,
      color: "#333"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/janhvi-wadhwa-984b5b249/",
      icon: linkedinIcon,
      color: "#0077b5"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/janhviwadhwa972/",
      icon: leetcodeIcon,
      color: "#f89f1b"
    },
    {
      name: "Instagram",
      url: "https://instagram.com/janhvi__wadhwa",
      icon: instagramIcon,
      color: "#e4405f"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@janhviwadhwa",
      icon: youtubeIcon,
      color: "#ff0000"
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-subtitle">
          Feel free to reach out for collaborations or just a friendly hello!
        </p>
        
        <div className="contact-content">
          {/* Email Section */}
          <div className="email-section">
            <h3 className="email-title">
              <i className="fas fa-envelope email-icon"></i>
              Email Me
            </h3>
            <a 
              href="mailto:janhviwadhwa972@gmail.com" 
              className="email-link"
            >
              janhviwadhwa972@gmail.com
              <i className="fas fa-paper-plane"></i>
            </a>
            <p className="email-note">
              
            </p>
          </div>

          {/* Social Links */}
          <div className="social-section">
            <h3 className="social-title">
              <i className="fas fa-share-alt"></i>
              Connect With Me
            </h3>
            <p className="social-subtitle">
              Check out my work and connect on various platforms
            </p>
            
            <div className="social-grid">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                  style={{ '--social-color': social.color }}
                >
                  <div className="social-icon-wrapper">
                    <img 
                      src={social.icon} 
                      alt={social.name}
                      className="social-icon-img"
                      style={{
                        width: '40px',
                        height: '40px',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                  <span className="social-name">{social.name}</span>
                  <i className="fas fa-external-link-alt social-arrow"></i>
                </a>
              ))}
            </div>
          </div>

       
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <div>
              <h4>Location</h4>
              <p>Sonipat, Haryana</p>
            </div>
          </div>
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <div>
              <h4>Phone</h4>
              <a href="tel:+919996808226">+91 9996808226</a>
            </div>
          </div>
          <div className="info-item">
            <i className="fas fa-clock"></i>
            <div>
              <h4>Available For</h4>
              <p>Internships & Collaborations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;