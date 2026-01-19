import "./app.css";

function App() {
  return (
    <div>
      {/* HERO SECTION */}
      <header className="header">
        <h1>Hello, I'm Jin</h1>
        <p>
          I am an IT student passionate about building user-friendly web
          applications and continuously improving my development skills.
        </p>
      </header>

      {/* BIG THREE PROJECTS */}
      <section className="section">
        <h2>The Big Three Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>What I Know</h3>
            <p>
              <strong>Student Management Website:</strong> A full-featured system built with HTML, CSS, JavaScript, and a relational database to manage student information, grades, and enrollment records. Demonstrates proficiency in frontend development and database design.
            </p>
          </div>

          <div className="card">
            <h3>What I Learned</h3>
            <p>
              <strong>E-Commerce System:</strong> A mini shopping platform where I mastered API integration, implemented cart functionality, and built checkout processing. This project deepened my understanding of real-world application architecture.
            </p>
          </div>

          <div className="card">
            <h3>What I Aspire to Do</h3>
            <p>
              <strong>Future Full-Stack Portfolio:</strong> Building a complete portfolio using React or Next.js, deployed on Vercel with real-world features including authentication, dynamic data handling, and modern UI/UX patterns.
            </p>
          </div>
        </div>
      </section>

      {/* GROWTH TAB */}
      <section className="section">
        <h2>Currently Learning</h2>
        <ul className="growth-list">
          <li>React fundamentals & hooks</li>
          <li>Next.js framework & optimization</li>
          <li>REST API & GraphQL integration</li>
          <li>UI/UX design best practices</li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Jin | Future-Proof Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
