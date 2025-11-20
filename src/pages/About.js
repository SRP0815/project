import React from "react";

export default function About() {
  return (
    <section>
      <h2>About Me</h2>
      <p style={{color:"var(--muted)", marginTop:8}}>
        I am a student learning frontend development. I enjoy building small apps with React, improving UI/UX, and sharing resources with classmates.
      </p>

      <h4 style={{marginTop:18}}>Skills</h4>
      <ul style={{color:"var(--muted)"}}>
        <li>HTML, CSS, JavaScript</li>
        <li>React, React Router</li>
        <li>Version control with Git</li>
      </ul>
    </section>
  );
}
