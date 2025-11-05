import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

import Navbar from './navbar';
import Head from './header'
import About from './about'
import Education from './skill';
import Project from './project'
import Contect from './contact';



function App() {
  return (
    <div>
      {/* 🔹 Navbar */}
      <Navbar />

      {/* 🔹 Sections with id */}
      <section id="header">
        <Head />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skill">
        <Education />
      </section>

      <section id="project">
        <Project />
      </section>

      <section id="contact">
        <Contect />
      </section>
    </div>
  );
}

export default App;



