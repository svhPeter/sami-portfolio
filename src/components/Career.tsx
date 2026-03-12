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
                <h4>AI-Assisted Full Stack Developer</h4>
                <h5>Project Based</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              React, Next.js, PostgreSQL, Prisma. Rapid MVP delivery with
              AI-assisted workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI/UX Design</h4>
                <h5>User-Focused Digital Products</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Designing user-focused digital product experiences and interfaces
              that users actually enjoy using.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic Designer</h4>
                <h5>Freelance (Twitch Streamers)</h5>
              </div>
              <h3>2021–2024</h3>
            </div>
            <p>
              Visual design and branding for online creators. Illustrator,
              Photoshop, Canva.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
