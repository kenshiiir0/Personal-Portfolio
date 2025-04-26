import React from 'react';
import { Link } from 'react-router-dom';

import ContactIcons from '../Contact/ContactIcons';

const { PUBLIC_URL } = process.env; // set automatically from package.json:homepage

const SideBar = () => (
  <section id="sidebar">
    <section id="intro">
      <Link to="/" className="logo">
        <img src={`${PUBLIC_URL}/images/cedric.jpg`} alt="" />
      </Link>
      <header>
        <h2>Cedric Angelo T. Gencianos</h2>
        <p>
          <a href="https://www.facebook.com/share/1LyzCRzptY/">Cedric Gencianos</a>
        </p>
      </header>
    </section>

    <section className="blurb">
      <h2>About</h2>
      <p>
        Hi, I&apos;m Cedric. I am a{' '}
        <a href="https://cvsu.edu.ph/bacoor/">CVSU Bacoor Branch</a> college student passionate about learning, building, and growing.
        Welcome to my little corner of the internet. Let me show you growing passion for tech, creativity, and turning ideas into something real.
        I may still be early in my journey, but I'm always learning, building, and exploring new things.
        
      </p>
      <ul className="actions">
        <li>
          {!window.location.pathname.includes('/resume') ? (
            <Link to="/resume" className="button">
              Learn More
            </Link>
          ) : (
            <Link to="/about" className="button">
              About Me
            </Link>
          )}
        </li>
      </ul>
    </section>

    <section id="footer">
      <ContactIcons />
      <p className="copyright">
        &copy; Cedric Gencianos
      </p>
    </section>
  </section>
);

export default SideBar;
