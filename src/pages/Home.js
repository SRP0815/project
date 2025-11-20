import React from "react";

export default function Home() {
  return (
    <section>
      <div className="hero">
        <div className="hero-left">
          <h1 style={{fontSize:32, margin:0}}>Hi, I’m SRP — a student & frontend dev</h1>
          <p style={{color:"var(--muted)", marginTop:10}}>
            I build responsive, accessible web apps mainly using React. Below are some projects I worked on.
          </p>

          <div style={{marginTop:16}}>
            <a className="btn" href="/projects">See Projects</a>
          </div>
        </div>

        <div className="hero-right">
          <img src="https://source.unsplash.com/600x400/?workspace,developer" alt="workspace" style={{width:"100%", borderRadius:10}}/>
        </div>
      </div>

      <h3 style={{marginTop:28}}>Featured Projects</h3>

      <div className="grid" aria-live="polite">
        <article className="card">
          <img src="https://source.unsplash.com/600x400/?education,books" alt="exam app"/>
          <div className="card-body">
            <h4>Exam Prep Sharing</h4>
            <p style={{color:"var(--muted)", marginTop:8}}>Students can upload and manage notes. Demo + file management features.</p>
            <div style={{marginTop:12}}>
              <a className="btn" href="/projects">View</a>
            </div>
          </div>
        </article>

        <article className="card">
          <img src="https://source.unsplash.com/600x400/?pets,dog" alt="pet app"/>
          <div className="card-body">
            <h4>Pet Care App Landing</h4>
            <p style={{color:"var(--muted)", marginTop:8}}>Attractive landing page for a pet care app.</p>
            <div style={{marginTop:12}}>
              <a className="btn" href="/projects">View</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
