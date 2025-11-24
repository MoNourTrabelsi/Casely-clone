import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>#EveryCaseCounts</h1>
          <p>That's right... your case gives back (big time). 
             For every case purchased, a portion is donated to our charity-of-the-month.</p>
          <Link to="/products" className="btn-primary">Shop Now</Link>
        </div>
      </section>

      <section className="club-section">
        <div className="section-content">
          <h2>Join the Monthly Club</h2>
          <p>Get a new designer case every month</p>
          <Link to="/subscription" className="btn-secondary">Join the Club</Link>
        </div>
      </section>

      <section className="compare-section">
        <h2>Compare Case Types</h2>
        <p>Can't decide between Bold, Classic or Essential?</p>
        <div className="case-types">
          <div className="case-type">
            <h3>Bold</h3>
            <p>Maximum protection with raised edges</p>
          </div>
          <div className="case-type">
            <h3>Classic</h3>
            <p>Slim profile with solid protection</p>
          </div>
          <div className="case-type">
            <h3>Essential</h3>
            <p>Ultra-thin and lightweight</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;