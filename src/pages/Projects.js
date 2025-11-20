import React from "react";

const projects = [
  {
    id: 1, title: "Exam Prep Sharing", desc: "Upload & manage study resources.",
  },
  {
    id: 2, title: "Pet Care Landing", desc: "Landing page & interaction for pet app.",
  },
  {
    id: 3, title: "React Todo", desc: "A small todo app demonstrating hooks.", 
  },
];

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <p style={{color:"var(--muted)", marginTop:6}}>Some projects I built while learning and experimenting.</p>

      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.id}>
            <img src={p.img} alt={p.title}/>
            <div className="card-body">
              <h4>{p.title}</h4>
              <p style={{color:"var(--muted)", marginTop:8}}>{p.desc}</p>
              <div style={{marginTop:12}}>
                <a className="btn" href="#">Live</a>
                <a style={{marginLeft:8}} href="#" >Code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
