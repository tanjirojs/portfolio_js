import "./styles/Credentials.css";
import { TbCertificate, TbBook, TbLayersUnion, TbSchool, TbCode } from "react-icons/tb";
import { FaGithub } from "react-icons/fa6";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics & Communication Engineering",
    institution: "Jalpaiguri Government Engineering College (Autonomous)",
    duration: "2016 – 2020",
    score: "DGPA: 7.44",
    desc: "Rigorous coursework in CMOS VLSI Design, Digital Circuit Synthesis, Signals & Systems, and Hardware Modeling with Verilog HDL and Python.",
  },
];

const certifications = [
  {
    title: "Physical Design Flow",
    issuer: "ASIC & VLSI Signoff Training",
    desc: "Comprehensive training on RTL-to-GDSII flow, floorplanning, placement, clock tree synthesis (CTS), routing, and physical verification (DRC/LVS).",
  },
  {
    title: "CMOS Digital VLSI Design",
    issuer: "VLSI Architecture & Circuits",
    desc: "Deep dive into CMOS logic gates, standard cell layout design, delay modeling, power optimization, and latch/flip-flop design characteristics.",
  },
  {
    title: "Hardware Modelling using Python Core & Advanced Verilog",
    issuer: "Digital Systems Design",
    desc: "RTL modeling of digital architectures using advanced Verilog HDL and Python script-based hardware verification/generation tools.",
  },
  {
    title: "VT on Railway Communication System",
    issuer: "Industrial Signalling & Telecom",
    desc: "Technical training on modern railway communication systems, signal routing, signalling protocols, and safety-critical hardware reliability.",
  },
];

const publications = [
  {
    title: "A Comparative Study of Support Vector Machine and Naive Bayes Classifier for Sentiment Analysis on Amazon Product Reviews",
    authors: "Jayjeet Sarkar (Co-Author)",
    tech: "Python, Amazon Database, SVM, Naive Bayes",
    desc: "Researched and implemented comparative machine learning models to analyze consumer sentiment on large-scale e-commerce datasets, optimizing feature extraction and classification accuracy.",
  },
];

const openSourceProjects = [
  {
    title: "100MHz Phase-Locked Loop (PLL)",
    role: "Analog / Mixed-Signal Design",
    tech: "Verilog, SPICE, Mixed-Signal Simulation",
    repoUrl: "https://github.com/tanjirojs/pll_100mhz",
    desc: "Full open-source implementation and architectural simulation of a 100MHz PLL, including PFD, charge pump, loop filter, VCO, and frequency divider.",
  },
];

const Credentials = () => {
  return (
    <div className="credentials-section section-container" id="credentials">
      <div className="credentials-container">
        <h2>
          Education, <span>Research</span>
          <br /> & Credentials
        </h2>

        <div className="credentials-grid">
          {/* Column 1: Education & Certifications */}
          <div className="credentials-column">
            <h3 className="column-title">
              <TbSchool className="icon-main" /> Education & Academic
            </h3>
            <div className="cards-list">
              {education.map((edu, index) => (
                <div className="credential-card" key={index} data-cursor="disable">
                  <div className="card-header">
                    <TbSchool className="card-icon" />
                    <div>
                      <h4>{edu.degree} — {edu.field}</h4>
                      <h5>{edu.institution} ({edu.duration})</h5>
                      <span className="tech-badge" style={{ marginTop: "6px" }}>{edu.score}</span>
                    </div>
                  </div>
                  <div className="details-popup">
                    <p>{edu.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="column-title" style={{ marginTop: "40px" }}>
              <TbCertificate className="icon-main" /> Certifications
            </h3>
            <div className="cards-list">
              {certifications.map((cert, index) => (
                <div className="credential-card" key={index} data-cursor="disable">
                  <div className="card-header">
                    <TbLayersUnion className="card-icon" />
                    <div>
                      <h4>{cert.title}</h4>
                      <h5>{cert.issuer}</h5>
                    </div>
                  </div>
                  <div className="details-popup">
                    <p>{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Publications & Open Source */}
          <div className="credentials-column">
            <h3 className="column-title">
              <TbBook className="icon-main" /> Publications
            </h3>
            <div className="cards-list">
              {publications.map((pub, index) => (
                <div className="credential-card publication-card" key={index} data-cursor="disable">
                  <div className="card-header">
                    <TbLayersUnion className="card-icon" />
                    <div>
                      <h4>{pub.title}</h4>
                      <h5>{pub.authors}</h5>
                      <span className="tech-badge">{pub.tech}</span>
                    </div>
                  </div>
                  <div className="details-popup">
                    <p>{pub.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="column-title" style={{ marginTop: "40px" }}>
              <TbCode className="icon-main" /> Open-Source Projects
            </h3>
            <div className="cards-list">
              {openSourceProjects.map((proj, index) => (
                <div className="credential-card" key={index} data-cursor="disable">
                  <div className="card-header">
                    <FaGithub className="card-icon" />
                    <div>
                      <h4>{proj.title}</h4>
                      <h5>{proj.role}</h5>
                      <span className="tech-badge">{proj.tech}</span>
                    </div>
                  </div>
                  <div className="details-popup">
                    <p>{proj.desc}</p>
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-github-link"
                      style={{ marginTop: "12px", display: "inline-flex" }}
                      data-cursor="disable"
                    >
                      <FaGithub /> View on GitHub
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Credentials;
