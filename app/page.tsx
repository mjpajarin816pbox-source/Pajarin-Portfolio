'use client';

import React, { useEffect, useState } from 'react';

const Portfolio: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ['home', 'about', 'skills', 'project', 'links'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-container">
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .portfolio-container {
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          overflow-x: hidden;
        }

        nav {
          position: fixed;
          top: 20px;
          right: 20px;
          left: 20px;
          z-index: 1000;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(79, 209, 255, 0.15);
          backdrop-filter: blur(20px);
          padding: 15px 40px;
          box-shadow: 0 8px 32px rgba(0, 93, 255, 0.25);
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          animation: slideDown 0.6s ease-out;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        nav a {
          text-decoration: none;
          color: white;
          font-weight: 600;
          margin: 0 20px;
          font-size: 15px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 10px 20px;
          border-radius: 30px;
          position: relative;
          letter-spacing: 0.5px;
        }

        nav a::before {
          content: '';
          position: absolute;
          bottom: 5px;
          left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 60%;
          height: 2px;
          background: white;
          transition: transform 0.3s ease;
        }

        nav a:hover::before {
          transform: translateX(-50%) scaleX(1);
        }

        nav a:hover {
          color: white;
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        nav a.active {
          color: white;
          background: linear-gradient(135deg, #005eff, #00b3ff);
          box-shadow: 0 4px 15px rgba(0, 94, 255, 0.4);
        }

        .home-section {
          height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: radial-gradient(circle at top, #000099 0%, #2598E8 40%, #1967CA 100%);
          position: relative;
          overflow: hidden;
          margin: 0;
          padding: 0;
        }

        .background-text {
          position: absolute;
          text-align: center;
          width: 100%;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .background-text h1 {
          font-size: 8rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 8px;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: -20px 0;
          line-height: 1;
          opacity: 0.15;
          filter: blur(2px);
          animation: textFloat 8s ease-in-out infinite;
        }

        @keyframes textFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        #m1 {
          background-image: linear-gradient(90deg, #002E7D, #004CBF, #0050FF);
          animation-delay: 0s;
        }

        #m2 {
          background-image: linear-gradient(90deg, #0D33B2, #2598E8, #1B66CC);
          animation-delay: 0.3s;
        }

        #m3 {
          background-image: linear-gradient(90deg, #0524D4, #008AED, #00B3FF);
          animation-delay: 0.6s;
        }

        .profile {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          z-index: 2;
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .pogi {
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(23, 33, 40, 0.4), rgba(3, 29, 55, 0.4));
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 80px rgba(0, 180, 255, 0.2);
          margin-bottom: 40px;
          position: relative;
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .pogi::before {
          content: '';
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 2px solid rgba(79, 209, 255, 0.3);
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.2; }
        }

        .pogi img {
          width: 110%;
          height: 110%;
          object-fit: fill;
          border-radius: 50%;
          border: 8px solid rgba(79, 209, 255, 0.3);
          transition: transform 0.3s ease;
        }

        .pogi:hover img {
          transform: scale(1.05);
        }

        .intro {
          max-width: 700px;
          margin-top: 20px;
          font-size: 17px;
          line-height: 1.8;
          color: #E0F7FA;
          z-index: 2;
          font-weight: 300;
          letter-spacing: 0.5px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .about-me {
          background: radial-gradient(ellipse at bottom, #0D33B2 0%, #2598E8 50%, #1B66CC 100%);
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          overflow-x: hidden;
          margin: 0;
          padding: 100px 20px;
          position: relative;
        }

        .about-me::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to bottom, rgba(25, 103, 202, 0.3), transparent);
        }

        .about-me h3 {
          align-self: flex-start;
          margin-left: 10%;
          margin-bottom: 50px;
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #001f5c, #005eff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 4px 20px rgba(0, 94, 255, 0.3);
          position: relative;
          animation: slideInLeft 0.8s ease-out;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .about-me h3::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #005eff, transparent);
          border-radius: 2px;
        }

        .about-p {
          max-width: 900px;
          margin: 0 auto 60px;
          font-size: 1.05rem;
          line-height: 2;
          text-align: left;
          color: white;
          background: rgba(255, 255, 255, 0.08);
          padding: 40px 50px;
          border-radius: 25px;
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .about-p:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
        }

        .info-boxes {
          display: flex;
          justify-content: center;
          gap: 50px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .info-box {
          background: linear-gradient(135deg, rgba(90, 143, 217, 0.9), rgba(37, 152, 232, 0.8));
          border-radius: 20px;
          overflow: hidden;
          width: 300px;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0, 37, 241, 0.25);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
        }

        .info-box::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s ease;
        }

        .info-box:hover::before {
          left: 100%;
        }

        .info-box:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 37, 241, 0.4);
        }

        .info-box img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .info-box:hover img {
          transform: scale(1.1);
        }

        .info-box button {
          width: 100%;
          background: linear-gradient(135deg, #0524D4, #008AED);
          color: white;
          border: none;
          padding: 18px 0;
          font-size: 1.1rem;
          cursor: pointer;
          font-weight: 700;
          border-top: 2px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          letter-spacing: 1px;
        }

        .info-box button:hover {
          background: linear-gradient(135deg, #0048ff, #00b3ff);
          letter-spacing: 2px;
        }

        .skill-section {
          background: linear-gradient(135deg, #00AAE3 0%, #2598E8 30%, #1967CC 70%, #00A8DF 100%);
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          overflow-x: hidden;
          margin: 0;
          padding: 100px 20px;
          position: relative;
        }

        .skill-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to bottom, rgba(27, 102, 204, 0.3), transparent);
        }

        .skill-section h2 {
          align-self: flex-start;
          margin-left: 10%;
          margin-bottom: 50px;
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #001f5c, #005eff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          animation: slideInLeft 0.8s ease-out;
        }

        .skill-section h2::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #005eff, transparent);
          border-radius: 2px;
        }

        .skills-intro {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          margin-bottom: 80px;
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .skills-intro img {
          width: 50px;
          height: 50px;
          animation: bounce 2s ease-in-out infinite;
        }

        .skills-intro svg {
          width: 50px;
          height: 50px;
          animation: bounce 2s ease-in-out infinite;
          filter: drop-shadow(0 4px 8px rgba(255, 215, 0, 0.4));
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .skills-intro p {
          max-width: 800px;
          font-size: 1.1rem;
          color: white;
          background: rgba(255, 255, 255, 0.15);
          padding: 20px 35px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .skills {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 50px;
        }

        .skill-card {
          background: rgba(255, 255, 255, 0.12);
          width: 320px;
          padding: 50px 30px;
          border-radius: 25px;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }

        .skill-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.1), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .skill-card:hover::before {
          opacity: 1;
        }

        .skill-card:hover {
          transform: translateY(-15px) scale(1.03);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35);
          background: rgba(255, 255, 255, 0.18);
        }

        .skill-card img {
          width: 70px;
          margin-bottom: 20px;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
          transition: transform 0.3s ease;
        }

        .skill-card svg {
          width: 70px;
          height: 70px;
          margin-bottom: 20px;
          filter: drop-shadow(0 4px 8px rgba(0, 180, 255, 0.4));
          transition: transform 0.3s ease;
        }

        .skill-card:hover img,
        .skill-card:hover svg {
          transform: scale(1.15) rotateY(15deg);
        }

        .skill-card h3 {
          font-size: 1.6rem;
          color: #fff;
          margin-bottom: 15px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .skill-card p {
          color: #f0f0f0;
          font-size: 1.05rem;
          line-height: 1.7;
          font-weight: 300;
        }

        .project-section {
          background: linear-gradient(135deg, #1B66CC 0%, #04A9E0 30%, #70DCFF 70%, #1B66CC 100%);
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow-x: hidden;
          margin: 0;
          padding: 120px 20px 80px;
          position: relative;
        }

        .project-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to bottom, rgba(112, 220, 255, 0.2), transparent);
        }

        .project-content {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 80px;
          flex-wrap: wrap;
        }

        .project-title {
          position: absolute;
          top: 50px;
          left: 10%;
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #001f5c, #005eff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: slideInLeft 0.8s ease-out;
        }

        .project-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #005eff, transparent);
          border-radius: 2px;
        }

        .project-left {
          flex: 1;
          min-width: 350px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          animation: slideInLeft 1s ease-out;
        }

        .cta img {
          width: 380px;
          height: 380px;
          border-radius: 50%;
          object-fit: cover;
          border: 6px solid rgba(13, 116, 255, 0.4);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 80px rgba(13, 116, 255, 0.3);
          transition: all 0.4s ease;
        }

        .cta img:hover {
          transform: scale(1.05) rotate(2deg);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5), 0 0 100px rgba(13, 116, 255, 0.5);
        }

        .camsur-traveller {
          background: linear-gradient(135deg, #01304b, #003d5c);
          color: #00d4ff;
          padding: 18px 45px;
          border-radius: 50px;
          font-weight: 700;
          text-transform: uppercase;
          border: 2px solid rgba(0, 212, 255, 0.3);
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(44, 33, 239, 0.4);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          letter-spacing: 2px;
          font-size: 1rem;
        }

        .camsur-traveller:hover {
          background: linear-gradient(135deg, #004466, #005c8a);
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 12px 35px rgba(44, 33, 239, 0.6);
          color: white;
        }

        .project-right {
          flex: 1;
          min-width: 400px;
          animation: slideInRight 1s ease-out;
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .description {
          background: linear-gradient(135deg, rgba(140, 208, 247, 0.95), rgba(112, 220, 255, 0.9));
          padding: 45px 50px;
          border-radius: 30px;
          text-align: left;
          font-size: 1.05rem;
          line-height: 1.9;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .description:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4);
        }

        .description p {
          margin-bottom: 20px;
          color: #01304b;
          font-weight: 400;
        }

        .description p:last-child {
          margin-bottom: 0;
        }

        .links-section {
          background: linear-gradient(135deg, #0D33B2, #1B66CC, #2598E8);
          min-height: 40vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 80px 20px;
          position: relative;
        }

        .links-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to bottom, rgba(37, 152, 232, 0.3), transparent);
        }

        .links-section h3 {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 50px;
          font-weight: 700;
          letter-spacing: 1px;
          animation: fadeInUp 0.8s ease-out;
        }

        .contact-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 60px;
          flex-wrap: wrap;
          max-width: 1000px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
          background: rgba(255, 255, 255, 0.1);
          padding: 20px 35px;
          border-radius: 50px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .contact-item:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
        }

        .contact-item svg {
          width: 30px;
          height: 30px;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }

        .contact-item span {
          color: #E0F7FA;
          font-size: 1.1rem;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        @media (max-width: 1200px) {
          .project-content {
            flex-direction: column;
            align-items: center;
          }

          .project-left, .project-right {
            min-width: auto;
            width: 100%;
            max-width: 600px;
          }
        }

        @media (max-width: 768px) {
          nav {
            padding: 12px 20px;
            flex-wrap: wrap;
          }

          nav a {
            margin: 5px 10px;
            font-size: 14px;
            padding: 8px 15px;
          }

          .background-text h1 {
            font-size: 3.5rem;
            letter-spacing: 3px;
          }

          .pogi {
            width: 280px;
            height: 280px;
          }

          .pogi::before {
            width: 310px;
            height: 310px;
          }

          .intro {
            font-size: 15px;
            padding: 0 20px;
          }

          .about-me h3,
          .skill-section h2,
          .project-title {
            margin-left: 5%;
            font-size: 2rem;
          }

          .about-p {
            padding: 30px;
            font-size: 1rem;
          }

          .info-boxes {
            gap: 30px;
          }

          .info-box {
            width: 100%;
            max-width: 350px;
          }

          .skills {
            gap: 30px;
          }

          .skill-card {
            width: 100%;
            max-width: 350px;
            padding: 40px 25px;
          }

          .project-title {
            position: relative;
            top: 0;
            left: 0;
            margin-bottom: 50px;
            text-align: center;
          }

          .cta img {
            width: 280px;
            height: 280px;
          }

          .description {
            width: 100%;
            padding: 30px;
          }

          .contact-container {
            flex-direction: column;
            gap: 25px;
          }

          .contact-item {
            width: 100%;
            max-width: 400px;
            justify-content: center;
            padding: 18px 25px;
          }

          .contact-item span {
            font-size: 0.95rem;
          }
        }
      `}</style>

      <nav>
        <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
        <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
        <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
        <a href="#project" className={activeSection === 'project' ? 'active' : ''}>Project</a>
        <a href="#links" className={activeSection === 'links' ? 'active' : ''}>Links</a>
      </nav>

      <section className="home-section" id="home">
        <div className="background-text">
          <h1 id="m1">MY PORTFOLIO</h1>
          <h1 id="m2">MY PORTFOLIO</h1>
          <h1 id="m3">MY PORTFOLIO</h1>
        </div>
        <div className="profile">
          <div className="pogi">
            <img src="/Images/Gemini_Generated_Image_q6yiddq6yiddq6yi.png" alt="Profile Photo" />
          </div>
          <p className="intro">
            This site is a testament to my growth and my commitment to continuous improvement.
            Take a look at the problems I've solved and the skills I'm currently developing.
            I'm ready to contribute and learn from industry professionals.
          </p>
        </div>
      </section>

      <section className="about-me" id="about">
        <h3>About Me</h3>
        <p className="about-p">
          Hello! I'm Mark James B. Pajarin, a 21-year-old third-year Bachelor of Science in Computer Science student
          from Camarines Sur. My academic journey has deepened my passion for technology, problem-solving, and
          innovation. Through my studies, I've been developing a solid foundation in programming, algorithms, and
          software development—skills that I'm eager to apply in real-world projects and future professional
          opportunities.
          <br /><br />
          Beyond the classroom, I stay connected to the digital world. I'm active on social media platforms like
          Instagram and TikTok, where I explore trends, share my interests, and express creativity. I also enjoy playing
          Mobile Legends, which has taught me valuable lessons in teamwork, strategic thinking, and adaptability—
          qualities I bring into my academic and personal life.
          As I continue my journey in Computer Science, I'm excited to grow further, collaborate with others, and
          contribute to the ever-evolving field of technology.
        </p>

        <div className="info-boxes">
          <div className="info-box">
            <img src="/Images/personal info.png" alt="Personal Info" />
            <button>Personal Info</button>
          </div>
          <div className="info-box">
            <img src="/Images/Anchor.png" alt="Goals and Plans" />
            <button>Goals and Plans</button>
          </div>
          <div className="info-box">
            <img src="/Images/Education.jpg" alt="Education" />
            <button>Education</button>
          </div>
        </div>
      </section>

      <section className="skill-section" id="skills">
        <h2>Skills</h2>

        <div className="skills-intro">
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FFD700" stroke="#FFA500" strokeWidth="1.5"/>
          </svg>
          <p>I apologize if my skills are still a work in progress, but I'm committed to improving and growing as I gain more experience in the field.</p>
        </div>

        <div className="skills">
          <div className="skill-card">
            <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#005eff" stroke="#00b3ff" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#00b3ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#00b3ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3>Basic C++</h3>
            <p>I'm just starting out with C++, but I understand its basic syntax, data types, and how to write simple programs.</p>
          </div>

          <div className="skill-card">
            <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="4" rx="1" fill="#005eff" stroke="#00b3ff" strokeWidth="1.5"/>
              <rect x="3" y="10" width="18" height="4" rx="1" fill="#0080ff" stroke="#00b3ff" strokeWidth="1.5"/>
              <rect x="3" y="17" width="18" height="4" rx="1" fill="#00a8ff" stroke="#00b3ff" strokeWidth="1.5"/>
            </svg>
            <h3>Stack Developer</h3>
            <p>I'm currently learning stack development, exploring how front-end and back-end technologies work together to build complete web applications.</p>
          </div>

          <div className="skill-card">
            <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="5" r="3" fill="#005eff" stroke="#00b3ff" strokeWidth="1.5"/>
              <circle cx="5" cy="12" r="2.5" fill="#0080ff" stroke="#00b3ff" strokeWidth="1.5"/>
              <circle cx="19" cy="12" r="2.5" fill="#0080ff" stroke="#00b3ff" strokeWidth="1.5"/>
              <circle cx="12" cy="19" r="3" fill="#00a8ff" stroke="#00b3ff" strokeWidth="1.5"/>
              <path d="M12 8L12 16M12 8L5 9.5M12 8L19 9.5M5 14.5L12 16M19 14.5L12 16" stroke="#00b3ff" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <h3>Data Structure & Algorithm</h3>
            <p>Excels at organizing data efficiently and solving complex problems through logical, optimized approaches.</p>
          </div>
        </div>
      </section>

      <section className="project-section" id="project">
        <h3 className="project-title">Project</h3>
        <div className="project-content">
          <div className="project-left">
            <div className="cta">
              <img src="/Images/Screenshot 2025-10-11 124056.png" alt="CAMSUR TRAVELLER" />
            </div>
            <button className="camsur-traveller">CAMSUR TRAVELLER APP</button>
          </div>

          <div className="project-right">
            <div className="description">
              <p>
                CamSur Traveller is your essential digital companion for
                exploring and managing your trip across the diverse
                provinces of Camarines Sur. Effortlessly discover key
                attractions and seamlessly book your rentals and travel
                schedules within the province's five distinct areas.
              </p>
              <p>
                <strong>Key Features:</strong><br />
                Interactive Navigation: Locate all these attractions and
                more on our easy-to-use map.
                Booking Engine: Instantly rent transportation, secure
                your ideal accommodation, and schedule local tours and
                activities across all municipalities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="links-section" id="links">
        <h3>Contact Me</h3>
        <div className="contact-container">
          <div className="contact-item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#4fd1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(79, 209, 255, 0.2)"/>
              <path d="M22 6L12 13L2 6" stroke="#4fd1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>markjamespajarin20050702@gmail.com</span>
          </div>
          
          <div className="contact-item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 16.92V19.92C22 20.49 21.54 20.97 20.97 21C20.72 21.01 20.46 21.01 20.21 21C10.2 20.49 2.48 12.77 2 2.79C1.99 2.54 1.99 2.28 2 2.03C2.03 1.46 2.51 1 3.08 1H6.08C6.6 1 7.03 1.39 7.1 1.9C7.23 2.89 7.47 3.85 7.9 4.76C8.05 5.1 7.97 5.51 7.7 5.77L5.79 7.68C7.24 10.62 9.38 12.76 12.32 14.21L14.23 12.3C14.49 12.03 14.9 11.95 15.24 12.1C16.15 12.53 17.11 12.77 18.1 12.9C18.61 12.97 19 13.4 19 13.92V16.92C19 17.42 18.5 17.92 18 17.92H16V16.92H22Z" fill="rgba(79, 209, 255, 0.2)" stroke="#4fd1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>09071574758</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;