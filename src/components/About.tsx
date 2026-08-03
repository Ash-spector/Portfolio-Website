import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a Full-Stack + ML Engineer who builds things end-to-end — from REST APIs and databases to trained models. On the full-stack side, I work with ASP.NET Core, React.js, and SQL Server to ship production features like authentication, catalogs, and order processing. On the ML side, I fine-tune transformer models (HuggingFace, PyTorch) for NLP tasks like multilingual emotion detection — work that's been published in IJNRD (2025). I like projects that need both: real backend engineering and applied AI, not just one or the other.
        </p>
      </div>
    </div>
  );
};

export default About;
