// src/Home1.js
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import universityCampus1 from './images/university-campus1.jpg'; // Import images
import universityCampus2 from './images/university-campus2.jpg';
import universityCampus3 from './images/university-campus3.jpg';
import universityCampus4 from './images/university-campus4.jpg';
import logo from './images/logo.png'; // Import the logo image

function Home1() {
  // Inline styles
  const styles = {
    body: {
      fontFamily: 'Arial, sans-serif',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#333',
      color: 'white',
      padding: '1rem 2rem',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    logoImage: {
      height: '50px', // Adjust the height as needed
    },
    logoText: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
    },
    navLinks: {
      display: 'flex',
      gap: '1rem',
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
    },
    heroSection: {
      backgroundColor: '#f4f4f4',
      padding: '4rem 2rem',
      textAlign: 'center',
    },
    heroHeading: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
    },
    heroParagraph: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
    },
    ctaButton: {
      backgroundColor: '#007bff',
      color: 'white',
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '1rem',
    },
    aboutSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '4rem 2rem',
    },
    aboutContent: {
      flex: 1,
      paddingRight: '2rem',
      marginLeft: '2cm', // Shift content 2cm to the left
    },
    aboutHeading: {
      fontSize: '2rem',
      marginBottom: '1rem',
    },
    aboutParagraph: {
      fontSize: '1rem',
      lineHeight: '1.5',
    },
    aboutImage: {
      maxWidth: '100%',
      borderRadius: '10px',
    },
    sliderContainer: {
      maxWidth: '600px', // Adjust as needed
      margin: '0 auto',
    },
    internshipsSection: {
      padding: '4rem 2rem',
      textAlign: 'center',
    },
    internshipsHeading: {
      fontSize: '2rem',
      marginBottom: '2rem',
    },
    internshipsGrid: {
      display: 'flex',
      justifyContent: 'space-around',
      gap: '1rem',
    },
    internshipCard: {
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '1rem',
      width: '300px',
      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    },
    internshipTitle: {
      fontSize: '1.5rem',
      marginBottom: '1rem',
    },
    internshipDescription: {
      fontSize: '1rem',
      marginBottom: '1.5rem',
    },
    applyButton: {
      backgroundColor: '#28a745',
      color: 'white',
      padding: '0.5rem 1rem',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '1rem',
    },
    footer: {
      backgroundColor: '#333',
      color: 'white',
      padding: '2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    contactInfo: {
      flex: 1,
    },
    usefulLinks: {
      flex: 1,
    },
    usefulLinksList: {
      listStyle: 'none',
      padding: 0,
    },
    usefulLink: {
      marginBottom: '0.5rem',
    },
    usefulLinkAnchor: {
      color: 'white',
      textDecoration: 'none',
    },
    copyright: {
      textAlign: 'center',
      marginTop: '2rem',
      fontSize: '0.9rem',
    },
  };

  // Slider settings
  const sliderSettings = {
    dots: true, // Show dots for navigation
    infinite: true, // Infinite looping
    speed: 500, // Transition speed
    slidesToShow: 1, // Number of slides to show at once
    slidesToScroll: 1, // Number of slides to scroll
    autoplay: true, // Auto-play the carousel
    autoplaySpeed: 3000, // Auto-play speed in milliseconds
  };

  return (
    <div style={styles.body}>
      {/* Header Section */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <img
            src={logo} // Use the imported logo image
            alt="University of Colombo Logo"
            style={styles.logoImage}
          />
          
        </div>
        <nav style={styles.navLinks}>
          <a href="/" style={styles.navLink}>Home</a>
          <a href="/#" style={styles.navLink}>About</a>
          <a href="/#" style={styles.navLink}>Internships</a>
          <a href="/#" style={styles.navLink}>Students</a>
          <a href="/login" style={styles.navLink}>Login</a>
 
        </nav>
      </header>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <h1 style={styles.heroHeading}>Welcome to the Internship Management System</h1>
        <p style={styles.heroParagraph}>Start your professional journey today with our wide range of internship opportunities.</p>
        <button style={styles.ctaButton}>Explore Internships</button>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <div style={styles.aboutContent}>
          <h2 style={styles.aboutHeading}>About the Internship Management System</h2>
          <p style={styles.aboutParagraph}>
            The Faculty of Technology, University of Colombo, is proud to introduce the Internship Management System. 
            This platform connects students with industry leaders, providing unique opportunities to gain real-world experience 
            and develop professional skills.
          </p>
        </div>
        <div style={styles.sliderContainer}>
          <Slider {...sliderSettings}>
            <div>
              <img
                src={universityCampus1}
                alt="University Campus 1"
                style={styles.aboutImage}
              />
            </div>
            <div>
              <img
                src={universityCampus2}
                alt="University Campus 2"
                style={styles.aboutImage}
              />
            </div>
            <div>
              <img
                src={universityCampus3}
                alt="University Campus 3"
                style={styles.aboutImage}
              />
            </div>
            <div>
              <img
                src={universityCampus4}
                alt="University Campus 4"
                style={styles.aboutImage}
              />
            </div>
          </Slider>
        </div>
      </section>

      {/* Featured Internships Section */}
      <section style={styles.internshipsSection}>
        <h2 style={styles.internshipsHeading}>Featured Internships</h2>
        <div style={styles.internshipsGrid}>
          <div style={styles.internshipCard}>
            <h3 style={styles.internshipTitle}>Software Development Intern</h3>
            <p style={styles.internshipDescription}>Gain hands-on experience in software development with a leading tech company.</p>
            <button style={styles.applyButton}>Apply Now</button>
          </div>
          <div style={styles.internshipCard}>
            <h3 style={styles.internshipTitle}>Data Science Intern</h3>
            <p style={styles.internshipDescription}>Work on real-world data analysis projects and build your data science skills.</p>
            <button style={styles.applyButton}>Apply Now</button>
          </div>
          <div style={styles.internshipCard}>
            <h3 style={styles.internshipTitle}>Marketing Intern</h3>
            <p style={styles.internshipDescription}>Learn digital marketing strategies and campaign management from industry experts.</p>
            <button style={styles.applyButton}>Apply Now</button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer style={styles.footer}>
        <div style={styles.contactInfo}>
          <h3>Contact Us</h3>
          <p>Faculty of Technology, University of Colombo, Sri Lanka</p>
          <p>Email: info@tech.cmb.ac.lk | Phone: +94 11 123 4567</p>
        </div>
        <div style={styles.usefulLinks}>
          <h3>Useful Links</h3>
          <ul style={styles.usefulLinksList}>
            <li style={styles.usefulLink}><a href="https://www.cmb.ac.lk" style={styles.usefulLinkAnchor}>University of Colombo</a></li>
            <li style={styles.usefulLink}><a href="/privacy-policy" style={styles.usefulLinkAnchor}>Privacy Policy</a></li>
            <li style={styles.usefulLink}><a href="/email-policy" style={styles.usefulLinkAnchor}>University Email Policy</a></li>
          </ul>
        </div>
        <div style={styles.copyright}>
          <p>© 2023 Faculty of Technology, University of Colombo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home1;