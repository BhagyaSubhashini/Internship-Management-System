import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import universityCampus1 from './images/university-campus1.jpg'; // Import images
import universityCampus2 from './images/university-campus2.jpg';
import universityCampus3 from './images/university-campus3.jpg';
import universityCampus4 from './images/university-campus4.jpg';
import logo from './images/logo.png'; // Import the logo image
import { Mail, Phone, Globe, MapPin, Clock, Book, Award, Users } from "lucide-react";

function Home1() {
  const [heroHover, setHeroHover] = useState(false);
  const [internshipsHover, setInternshipsHover] = useState(false);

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
      backgroundColor: '#0c0a1a',
      color: 'white',
      padding: '1rem 2rem',
      '@media (max-width: 768px)': {
        flexDirection: 'column',
        padding: '1rem',
      },
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      '@media (max-width: 768px)': {
        marginBottom: '1rem',
      },
    },
    logoImage: {
      height: '50px', // Adjust the height as needed
    },
    logoText: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
    },
    buttonContainer: {
      display: 'flex',
      gap: '1rem', // Space between Login and Signup buttons
      '@media (max-width: 768px)': {
        flexDirection: 'column',
        gap: '0.5rem',
      },
    },
    loginButton: {
      background: 'linear-gradient(45deg, #007bff, #0056b3)',
      color: 'white',
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    signupButton: {
      background: 'linear-gradient(45deg, #28a745, #218838)',
      color: 'white',
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    heroSection: {
      backgroundColor: heroHover ? '#4eb0e8' : '#c3dae7',
      padding: '4rem 2rem',
      textAlign: 'center',
      transition: 'background-color 0.3s ease',
      '@media (max-width: 768px)': {
        padding: '2rem 1rem',
      },
    },
    heroHeading: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
      '@media (max-width: 768px)': {
        fontSize: '1.8rem',
      },
    },
    heroParagraph: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      '@media (max-width: 768px)': {
        fontSize: '1rem',
      },
    },
    ctaButton: {
      background: 'linear-gradient(45deg, #28a745, #218838)',
      color: 'white',
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    aboutSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '4rem 3rem',
      '@media (max-width: 768px)': {
        flexDirection: 'column',
        padding: '2rem 1rem',
      },
    },
    aboutContent: {
      flex: 1,
      paddingRight: '3rem',
      marginLeft: '3cm', // Shift content 2cm to the left
      '@media (max-width: 768px)': {
        paddingRight: '0',
        marginLeft: '0',
        textAlign: 'center',
      },
    },
    aboutHeading: {
      fontSize: '2rem',
      marginBottom: '1rem',
      '@media (max-width: 768px)': {
        fontSize: '1.5rem',
      },
    },
    aboutParagraph: {
      fontSize: '1rem',
      lineHeight: '1.5',
      textAlign: 'justify',
      '@media (max-width: 768px)': {
        textAlign: 'center',
      },
    },
    aboutImage: {
      maxWidth: '2000px', // Increased width for the images
      width: '100%', // Ensure the image takes the full width of its container
      borderRadius: '10px',
    },
    sliderContainer: {
      maxWidth: '800px', // Increased width to match the images
      margin: '0 auto',
      '@media (max-width: 768px)': {
        maxWidth: '100%',
        padding: '0 1rem',
      },
    },
    internshipsSection: {
      backgroundColor: internshipsHover ? '#4eb0e8' : '#c3dae7', // Light blue background for the section
      padding: '8rem 2rem',
      textAlign: 'center',
      transition: 'background-color 0.3s ease',
      '@media (max-width: 768px)': {
        padding: '4rem 1rem',
      },
    },
    internshipsHeading: {
      fontSize: '2rem',
      marginBottom: '2rem',
      color: '#333', // Dark gray color for the heading
      '@media (max-width: 768px)': {
        fontSize: '1.5rem',
      },
    },
    internshipsGrid: {
      display: 'flex',
      justifyContent: 'space-around',
      gap: '1rem',
      '@media (max-width: 768px)': {
        flexDirection: 'column',
        alignItems: 'center',
      },
    },
    internshipCard: {
      backgroundColor: '#ffffff', // White background for the cards
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '1rem',
      width: '300px',
      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
      '@media (max-width: 768px)': {
        width: '100%',
        maxWidth: '300px',
      },
    },
    internshipTitle: {
      fontSize: '1.5rem',
      marginBottom: '1rem',
      color: '#007bff', // Blue color for the title
    },
    internshipDescription: {
      fontSize: '1rem',
      marginBottom: '1.5rem',
      color: '#555', // Dark gray color for the description
    },
    applyButton: {
      background: 'linear-gradient(45deg, #28a745, #218838)',
      color: 'white',
      padding: '0.5rem 1rem',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    footer: {
      backgroundColor: '#0c0a1a',
      color: 'white',
      padding: '0',  // Changed to accommodate the new banner
    },
    footerContainer: {
      padding: '2rem',
      textAlign: 'center',
      '@media (max-width: 768px)': {
        padding: '1rem',
      },
    },
    footerGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr', // Only one column for Contact Information
      gap: '2rem',
    },
    footerSection: {
      flex: 1,
      textAlign: 'center',
    },
    footerHeading: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
    },
    footerList: {
      listStyle: 'none',
      padding: 0,
      marginBottom: '1rem',
      justifyContent: 'center',
    },
    footerListItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '0.75rem',
    },
    footerLink: {
      color: 'white',
      textDecoration: 'none',
      transition: 'color 0.3s ease',
    },
    footerIcon: {
      width: '20px',
      height: '20px',
      color: '#60a5fa',
    },
    footerBottom: {
      borderTop: '1px solid #4B5563',
      marginTop: '2rem',
      paddingTop: '2rem',
      display: 'flex',
      justifyContent: 'center', // Center-align footer bottom content
      alignItems: 'center',
      flexDirection: 'column', // Stack items vertically
    },
    copyright: {
      fontSize: '0.875rem',
      marginBottom: '1rem',
    },
    footerBottomLinks: {
      display: 'flex',
      gap: '1.5rem',
    },
  };

  // Slider settings for continuous movement
  const sliderSettings = {
    dots: true, // Show dots for navigation
    infinite: true, // Infinite looping
    speed: 500, // Transition speed
    slidesToShow: 1, // Number of slides to show at once
    slidesToScroll: 1, // Number of slides to scroll
    autoplay: true, // Auto-play the carousel
    autoplaySpeed: 3000, // Auto-play speed in milliseconds
    fade: true, // Enable fade effect for smooth transitions
    cssEase: 'linear', // Smooth linear transition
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
        <div style={styles.buttonContainer}>
          <button 
            style={styles.loginButton}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #0056b3, #007bff)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #007bff, #0056b3)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Login
          </button>
          <button 
            style={styles.signupButton}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #218838, #28a745)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #28a745, #218838)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Signup
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        style={styles.heroSection}
        onMouseEnter={() => setHeroHover(true)}
        onMouseLeave={() => setHeroHover(false)}
      >
        <h1 style={{ ...styles.heroHeading }}>
          Welcome to the Internship Information Management System  Faculty Of Technology, University Of Colombo
          <p></p>
        </h1>
        <p style={styles.heroParagraph}>Start your professional journey today with our wide range of internship Information opportunities.</p>
        <button 
          style={styles.ctaButton}
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(45deg, #218838, #28a745)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(45deg, #28a745, #218838)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Explore Internships
        </button>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <div style={styles.aboutContent}>
          <h2 style={styles.aboutHeading}>About the Internship Information Management System</h2>
          <p style={styles.aboutParagraph}>
            The Faculty of Technology, University of Colombo, introduces the Internship Information Management System—an
            interactive web platform with a centralized database designed to efficiently collect and manage internship
            information from third- and fourth-year undergraduate students.

            This system aims to provide valuable insights and experiences to non-intern undergraduates, assisting them in their own internship pursuits.
            By bridging the gap between academia and industry, the platform benefits students, faculty, and employers alike,
            fostering professional growth and real-world experience.
          </p>
        </div>
      </section>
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

      {/* Featured Internships Section */}
      <section 
        style={styles.internshipsSection}
        onMouseEnter={() => setInternshipsHover(true)}
        onMouseLeave={() => setInternshipsHover(false)}
      >
        <h2 style={styles.internshipsHeading}>Special Features</h2>
        <div style={styles.internshipsGrid}>
          <div 
            style={styles.internshipCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.backgroundColor = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = '#ffffff';
            }}
          >
            <h3 style={styles.internshipTitle}>Internship Guidelines!</h3>
            <p style={styles.internshipDescription}>Explore the key requirements and essential details for securing your internship successfully</p>
            <button 
              style={styles.applyButton}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #218838, #28a745)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #28a745, #218838)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Explore Now
            </button>
          </div>
          <div 
            style={styles.internshipCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.backgroundColor = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = '#ffffff';
            }}
          >
            <h3 style={styles.internshipTitle}>Essential CV Writing Tips!</h3>
            <p style={styles.internshipDescription}>Discover the fundamental principles and key strategies for crafting a compelling and professional CV that stands out</p>
            <button 
              style={styles.applyButton}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #218838, #28a745)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #28a745, #218838)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              View Now
            </button>
          </div>
          <div 
            style={styles.internshipCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.backgroundColor = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = '#ffffff';
            }}
          >
            <h3 style={styles.internshipTitle}>Best Platforms to Find Top Internships!</h3>
            <p style={styles.internshipDescription}>Explore the Best Platforms to Discover Top Internship Opportunities</p>
            <button 
              style={styles.applyButton}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #218838, #28a745)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(45deg, #28a745, #218838)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Discover Now
            </button>
          </div>
        </div>
      </section>

{/* Enhanced Footer Section */}
<footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <div style={styles.footerGrid}>
            {/* Contact Information */}
            <div style={styles.footerSection}>
              <ul style={styles.footerList}>
                <li style={styles.footerListItem}>
                  <MapPin style={styles.footerIcon} />
                  <a 
                    href="https://maps.app.goo.gl/6AYqLt4iygrUceTy6" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={styles.footerLink}
                  >
                    Faculty of Technology, University of Colombo, Sri Lanka
                  </a>
                </li>
                <li style={styles.footerListItem}>
                  <Mail style={styles.footerIcon} />
                  <a 
                    href="https://mail.google.com/mail/u/1/#inbox?compose=new&to=info@tech.cmb.ac.lk" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={styles.footerLink}
                  >
                    info@tech.cmb.ac.lk
                  </a>
                </li>
                <li style={styles.footerListItem}>
                  <Phone style={styles.footerIcon} />
                  <span>+94 769609017</span>
                </li>
                <li style={styles.footerListItem}>
                  <Clock style={styles.footerIcon} />
                  <span>Mon - Fri: 8:30 AM - 4:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div style={styles.footerBottom}>
            <p style={styles.copyright}>© 2025 Faculty of Technology, University of Colombo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home1;