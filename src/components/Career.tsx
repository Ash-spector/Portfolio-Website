import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>CS Soft Solutions (India) Pvt Ltd</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built and shipped full-stack modules (authentication, catalog, order processing) for a live enterprise e-commerce platform using ASP.NET Core 8, React.js, SQL Server, and REST APIs. Designed 15+ REST endpoints & automated manual workflows with EF Core stored procedures.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>Himachal Pradesh Technical Univ.</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Graduated with CGPA 7.16 (2022–2026). Specialized in Core Computer Science including Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and Operating Systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Published Researcher & Winner</h4>
                <h5>IJNRD & HPTU Competitions</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Published research on Machine Learning in Bioinformatics (IJNRD 2025). Won 1st Place in HPTU Project Competition (Gesture Recognition ML/CV), Bit Battle Quiz Winner, and participant in GitHub Copilot & Gemini hackathons.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
