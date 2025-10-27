import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <header className="header"></header>
      
      <section className="hero">
        <h1>About Us</h1>
      </section>

      <div className="content">
        <h2>Our Heritage</h2>
        <p>
          Sanluis, a trusted automotive brand for over 66 years, imports, distributes, and retails vehicles, auto parts, and accessories across East & Southern Africa.
        </p>
        <p>
          With over 80 branches in Kenya, Tanzania, Rwanda, Uganda, and Zambia, we prioritize reliability, innovation, and customer satisfaction, making Sanluis a leading name in the region.
        </p>

        <div className="innovation-section">
          <h3>Driving the Future of Automotive Innovation</h3>
          <p>Sanluis is building a digital automotive ecosystem for buying, selling, and maintaining vehicles across Africa, blending convenience, technology, and trust.</p>
          <ul>
            <li>Smart car marketplace with verified users</li>
            <li>AI-powered pricing and vehicle recommendations</li>
            <li>Integrated financing and insurance solutions</li>
            <li>Mobile-first, personalized user experiences</li>
            <li>Seamless access to spare parts and maintenance</li>
          </ul>
          <p>With these innovations, Sanluis is shaping smarter, faster, and safer mobility solutions for customers, dealers, and partners across Africa.</p>
        </div>
      </div>
    </div>
  );
}

export default About;