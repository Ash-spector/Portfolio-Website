import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "CodeHire",
    category: "Full-Stack Freelance Platform",
    tools: "ASP.NET Core 8, React.js, SQL Server, EF Core, JWT, SignalR, Stripe",
    link: "https://codehire-one.vercel.app/",
    code: "https://github.com/Ash-spector/CodeHire",
    image: "/images/codehire.png",
  },
  {
    name: "CrossLingual Emotion",
    category: "AI / ML & Multilingual NLP",
    tools: "Python, XLM-RoBERTa, HuggingFace, PyTorch, Google Colab",
    link: "https://github.com/Ash-spector/CrossLingual-Emotion-Detection",
    code: "https://github.com/Ash-spector/CrossLingual-Emotion-Detection",
    image: "/images/cross lingual.png",
  },
  {
    name: "National Park Trail Booking",
    category: "Full-Stack REST API Platform",
    tools: "ASP.NET Core 8, SQL Server, Stripe, Twilio SMS API",
    link: "https://github.com/Ash-spector/National_Park_API_Based",
    code: "https://github.com/Ash-spector/National_Park_API_Based",
    image: "/images/national park.png",
  },
  {
    name: "Careerise",
    category: "AI Mobile App & Backend",
    tools: "Flutter, FastAPI, MongoDB, NLP Resume Parsing",
    link: "https://github.com/Ash-spector/careerise",
    code: "https://github.com/Ash-spector/careerise",
    image: "/images/careerise.png",
  },
];

const Work = () => {
  useGSAP(() => {
    function getScrollAmount() {
      const workFlex = document.querySelector(".work-flex") as HTMLElement;
      const boxes = document.querySelectorAll(".work-box");
      if (!workFlex || !boxes || boxes.length === 0) return 0;

      let totalWidth = 0;
      boxes.forEach((box) => {
        totalWidth += (box as HTMLElement).offsetWidth;
      });

      return Math.max(0, totalWidth - workFlex.clientWidth);
    }

    let timeline: gsap.core.Timeline | null = null;

    const timer = setTimeout(() => {
      const workSection = document.querySelector(".work-section");
      if (!workSection) return;

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getScrollAmount(),
        ease: "none",
      });

      ScrollTrigger.refresh();
    }, 100);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);
    const images = document.querySelectorAll(".work-flex img");
    images.forEach((img) => {
      img.addEventListener("load", handleLoad);
    });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
      images.forEach((img) => {
        img.removeEventListener("load", handleLoad);
      });
      if (timeline) {
        timeline.kill();
      }
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
