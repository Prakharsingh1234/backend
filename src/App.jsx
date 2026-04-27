import "./frontend.css";

export default function App() {
  return (
    <div className="page">
  <div className="bg-glow"></div>

  <div className="container">

    {/* Hero */}
    <div className="hero">
      <p className="hero-tag">BACKEND ROADMAP</p>

      <h1 className="hero-title">
        Build your systems{" "}
        <span className="gradient-text">with power</span>
      </h1>

      <p className="hero-sub">
        Learn how to build scalable, secure, and high-performance backend systems
      </p>
    </div>

    {/* Sections */}
    <div className="sections">

      <Card title="📘 Description">
        Backend development focuses on server-side logic, databases, and APIs.
        It ensures data is processed correctly and applications run efficiently behind the scenes.
      </Card>

      <Card title="🛠 Tech Stack">
        <ul>
          <li>JavaScript (Node.js) / Python / Java</li>
          <li>Express.js / Django / Spring Boot</li>
          <li>Databases (MongoDB, MySQL, PostgreSQL)</li>
          <li>REST APIs / GraphQL</li>
          <li>Authentication (JWT, OAuth)</li>
          <li>Git & GitHub</li>
        </ul>
      </Card>

      <Card title="🗺 Roadmap">
        <ol>
          <li>Learn a backend language (Node.js / Python / Java)</li>
          <li>Understand HTTP, servers, and APIs</li>
          <li>Learn a framework (Express / Django / Spring)</li>
          <li>Work with databases (SQL + NoSQL)</li>
          <li>Build REST APIs</li>
          <li>Add authentication & authorization</li>
          <li>Deploy apps (Docker, Cloud basics)</li>
        </ol>
      </Card>

      <Card title="🚀 Future Scope">
        <ul>
          <li>Backend Engineer</li>
          <li>Full Stack Developer</li>
          <li>DevOps Engineer</li>
          <li>Cloud Engineer</li>
        </ul>
      </Card>

    </div>
  </div>
</div>
  );
}


/* ✅ Card Component */
function Card({ title, children }) {
  return (
    <div className="card-wrapper">
      <div className="card">
        <h2 className="card-title">{title}</h2>
        <div className="card-content">{children}</div>
      </div>
    </div>
  );
}
