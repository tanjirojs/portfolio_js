import "./styles/DetailedProjects.css";
import { FaGithub } from "react-icons/fa6";

type ProjectItem = {
  title: string;
  image?: string;
  isSvg?: boolean;
  svgType?: string;
  githubUrl?: string;
  points: string[];
};

type CompanyGroup = {
  company: string;
  date: string;
  role: string;
  projects: ProjectItem[];
};

const projectData: CompanyGroup[] = [
  {
    company: "Semidynamics",
    date: "Dec 2026 – Present",
    role: "Physical Implementation Engineer • Barcelona, Spain",
    projects: [
      {
        title: "Static Timing Analysis (STA) & Timing Signoff",
        isSvg: true,
        svgType: "sta-timing",
        points: [
          "Working on Static Timing Analysis (STA) within the Physical Implementation team at Semidynamics in Barcelona, Spain.",
          "Performing Multi-Corner Multi-Mode (MCMM) STA and critical-path analysis to drive setup and hold timing convergence.",
          "Developing, validating, and maintaining SDC timing constraints for clean timing signoff across design iterations.",
          "Collaborating across physical implementation and design teams on timing ECO analysis and signoff readiness."
        ]
      }
    ]
  },
  {
    company: "Synopsys Inc.",
    date: "Sept 2024 – Sept 2026",
    role: "Senior R&D Physical Design Engineer",
    projects: [
      {
        title: "Glitch Detector IP",
        image: "/images/glitch_detector.png",
        points: [
          "Led full RTL-to-GDSII physical design and PNR signoff and delivered 5 GHz timing closure on critical N3P designs with custom clock tree strategies, achieving zero setup/hold violations and a fully signoff-clean GDSII for ARM.",
          "Drove TNS to zero via targeted ECO optimizations while meeting power/area budgets, enabling on-time tape-out to Google.",
          "Enhanced power integrity and closure efficiency through optimized grid design and automation, reducing IR drop (<5%) and improving TAT by 30% across N3P programs.",
          "Worked on N2P tech node with architectural changes in the same IP.",
          "Fixed LEC-related issues and complex LUP violations, achieving full DRC/LVS and PERC clean signoff."
        ]
      },
      {
        title: "SLM Subsystem Soft IP",
        image: "/images/slm_subsystem.png",
        points: [
          "Owned full ownership of PVTC SIP releases which involves TOP/SDA/wrapper level STA signoff for PVTC Soft IP.",
          "Authored and maintained SDC constraints, managed Design Compiler synthesis flows, and resolved complex customer JIRAs.",
          "Ensured clean netlist handoff to P&R with zero constraint regressions across five consecutive releases."
        ]
      },
      {
        title: "Process Detector IP",
        image: "/images/process_detector.png",
        points: [
          "Led full RTL-to-GDSII physical design and PNR signoff for high-speed SLM subsystems in the SF2A, N3A, and N5 nodes.",
          "Delivered fully optimized, DRC/LVS-clean implementations with zero waived violations directly to Google, achieving all contractual PPA targets.",
          "Resolved 100% of routing DRC violations in a congestion-critical SLM subsystem by implementing an advanced cell spreading and layer assignment strategy during detailed routing, achieving clean Calibre signoff with zero remaining errors on tape-out.",
          "Built and deployed custom automation scripts for RO chain routing standardization, reducing per-block design closure time and enabling consistent power-grid implementation across N3P subsystem deliverables."
        ]
      }
    ]
  },
  {
    company: "AlphawaveSemi",
    date: "Jan 2024 – Sept 2024",
    role: "Engineer II ASIC Physical Design",
    projects: [
      {
        title: "Company's 1st Chiplet Implementation (1st Chiplet Product)",
        image: "/images/chiplet_22fdx.png",
        points: [
          "Served as Sub-System Level owner for the total RTL2GDS flow, interacting with Leaf-level block owners on pin placement and dimension calculations and guiding them on implementation.",
          "Fixed low-node placement congestion by utilizing different floorplan methods and manual placement, resolving leaf-level block pin routing congestion at the subsystem level.",
          "Worked closely with RTL and DFT teams for constraint development.",
          "Independently worked on LEC issues, DRC, LVS cleaning, LDL & PERC verification.",
          "Assisted in leaf-level blocks' timing fixing ECOs and subsystem-level timing signoff."
        ]
      }
    ]
  },
  {
    company: "AlphawaveSemi",
    date: "Jan 2023 – Jan 2024",
    role: "Engineer I ASIC Physical Design",
    projects: [
      {
        title: "GF - 22FDX Hierarchical Block Implementation",
        isSvg: true,
        points: [
          "Responsible for GF - 22FDX Hierarchical block implementation, IO placement, Bump assignment, and Timing closure.",
          "Worked on various techniques of logical and physical synthesis to get best results on timing and area optimization. Analyzed check_timing reports for constraint cleanup and LEC debugging, providing feedback to customer on RTL datatypes.",
          "Proposed SDC changes to RTL owner based on analysis of complex clocking, Clock Domain Crossings (CDC), and Reset Domain Crossings (RDC).",
          "Developed hierarchical block-level SDC by integrating block-level SDC and aligning with Top-Level Chip Architecture.",
          "Helped on partitioning and pin placement of leaf-level blocks while floorplanning, implementing 3.8 Million standard cell instances with a 500MHz clock frequency.",
          "Worked on soft IP and hard IP implementations with automated custom powerplan for eMRAM, PLL, EFUSE, and PVT Sensor as per integration guidelines.",
          "Implemented custom clock trees with high drive strength buffers and flexible H-tree designs, using superbuffer implementation due to large block sizes in subsystem and Top level.",
          "Collaborated with Customer and IP Vendors (eMRAM, PLL) on integration guidelines and constraints updates.",
          "Responsible for ECO and Timing signoff, DRC/LVS cleaning for final GDS release to TOP level, resolving IR violations and extensive EM violations.",
          "Implemented Top-level RDL routing and BUMP implementation with IO placement."
        ]
      }
    ]
  },
  {
    company: "OpenFive (later AlphawaveSemi)",
    date: "Jan 2021 – Dec 2022",
    role: "Engineer ASIC Physical Design",
    projects: [
      {
        title: "Memory Wrapper Block TSMC 12ffc",
        isSvg: true,
        svgType: "memory-wrapper",
        points: [
          "PnR and timing convergence of Memory Wrapper block in TSMC 12ffc (RTL to GDS implementation).",
          "Implemented memory dense blocks and memory placement in 4mm × 4mm block with 800MHz clock and custom clock tree build.",
          "Achieved timing closure by implementing fixes to reduce crosstalk.",
          "Performed physical verification (DRC/LVS) and static/dynamic IR analysis."
        ]
      },
      {
        title: "Memory Dense Block GF 40nm",
        isSvg: true,
        svgType: "memory-dense",
        points: [
          "PnR and timing convergence of Memory Dense block in GF 40nm (RTL to GDS implementation).",
          "Implemented standard cell dense blocks and memory placement.",
          "Performed manual timing ECO fixes, IR analysis, and physical verification (DRC/LVS/Antenna)."
        ]
      }
    ]
  },
  {
    company: "Open-Silicon Research (AlphawaveSemi)",
    date: "June 2020 – Dec 2020",
    role: "Trainee Physical Design Engineer",
    projects: [
      {
        title: "VT Cell & PPA Optimization Analysis",
        isSvg: true,
        svgType: "vt-ppa",
        points: [
          "Analyzed company projects statistics with various project data to generate a comparison for using better flavours of VT cell to get better PPA across 12nm, 7nm, and 6nm nodes.",
          "Responsible for synthesis and PnR of PPA implementation.",
          "Executed commands and implemented Synthesis, PnR, and Physical Verification from RTL to GDSII."
        ]
      }
    ]
  },
  {
    company: "Open-Source Projects",
    date: "GitHub Repository",
    role: "Analog & Mixed-Signal IC Designer",
    projects: [
      {
        title: "100MHz Phase-Locked Loop (PLL)",
        isSvg: true,
        svgType: "pll-project",
        githubUrl: "https://github.com/tanjirojs/pll_100mhz",
        points: [
          "Full open-source implementation and simulation of a 100MHz Phase-Locked Loop (PLL).",
          "Designed Phase Frequency Detector (PFD), Charge Pump, Loop Filter, Voltage-Controlled Oscillator (VCO), and Frequency Divider.",
          "Validated phase-locking dynamics, jitter reduction, and frequency convergence.",
          "Publicly accessible repository on GitHub for the VLSI community."
        ]
      }
    ]
  }
];

const renderSvgGraphic = (type: string | undefined) => {
  if (type === "sta-timing") {
    return (
      <svg viewBox="0 0 100 100" className="project-svg-graphic">
        <text x="8" y="20" fill="#5eead4" fontSize="5" fontWeight="bold">CLK</text>
        <path d="M 22,25 L 30,25 L 30,13 L 44,13 L 44,25 L 58,25 L 58,13 L 72,13 L 72,25 L 88,25" fill="none" stroke="#5eead4" strokeWidth="1.8" />
        <text x="8" y="47" fill="#a383ff" fontSize="5" fontWeight="bold">DATA</text>
        <path d="M 22,40 L 34,40 L 40,52 L 66,52 L 72,40 L 88,40" fill="none" stroke="#a383ff" strokeWidth="1.8" />
        <path d="M 22,52 L 34,52 L 40,40 L 66,40 L 72,52 L 88,52" fill="none" stroke="#a383ff" strokeWidth="1.4" strokeOpacity="0.6" />
        <line x1="58" y1="13" x2="58" y2="74" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeDasharray="2,2" />
        <line x1="72" y1="25" x2="72" y2="74" stroke="#5eead4" strokeWidth="1.2" strokeDasharray="2,2" />
        <rect x="58" y="62" width="14" height="10" rx="2" fill="rgba(94, 234, 212, 0.15)" stroke="#5eead4" strokeWidth="1.2" />
        <text x="20" y="84" fill="rgba(255,255,255,0.75)" fontSize="5" fontWeight="bold">MCMM STA • SETUP / HOLD SLACK</text>
      </svg>
    );
  }
  if (type === "pll-project") {
    return (
      <svg viewBox="0 0 100 100" className="project-svg-graphic">
        <rect x="6" y="35" width="22" height="30" rx="3" fill="none" stroke="#5eead4" strokeWidth="1.5" />
        <text x="10" y="52" fill="#5eead4" fontSize="4.5" fontWeight="bold">PFD/CP</text>
        <line x1="28" y1="50" x2="38" y2="50" stroke="#5eead4" strokeWidth="1.5" />
        <rect x="38" y="35" width="24" height="30" rx="3" fill="none" stroke="#a383ff" strokeWidth="1.5" />
        <text x="42" y="52" fill="#a383ff" fontSize="4.5" fontWeight="bold">FILTER</text>
        <line x1="62" y1="50" x2="72" y2="50" stroke="#a383ff" strokeWidth="1.5" />
        <rect x="72" y="35" width="22" height="30" rx="3" fill="none" stroke="#5eead4" strokeWidth="1.5" />
        <text x="77" y="52" fill="#5eead4" fontSize="4.5" fontWeight="bold">VCO</text>
        <path d="M 83,65 L 83,82 L 17,82 L 17,65" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="3,3" />
        <text x="36" y="80" fill="rgba(255,255,255,0.7)" fontSize="4.5">100MHz /N</text>
      </svg>
    );
  }
  if (type === "memory-wrapper") {
    return (
      <svg viewBox="0 0 100 100" className="project-svg-graphic">
        <rect x="10" y="10" width="80" height="80" rx="6" fill="none" stroke="#5eead4" strokeWidth="2" strokeDasharray="4,4" />
        <rect x="25" y="25" width="20" height="20" rx="3" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="2" />
        <rect x="55" y="25" width="20" height="20" rx="3" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="2" />
        <rect x="25" y="55" width="20" height="20" rx="3" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="2" />
        <rect x="55" y="55" width="20" height="20" rx="3" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="2" />
        <path d="M 50,10 L 50,90 M 10,50 L 90,50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="4" fill="#a383ff" />
      </svg>
    );
  }
  if (type === "memory-dense") {
    return (
      <svg viewBox="0 0 100 100" className="project-svg-graphic">
        <rect x="15" y="15" width="70" height="70" rx="4" fill="none" stroke="#a383ff" strokeWidth="2" />
        <line x1="15" y1="35" x2="85" y2="35" stroke="#a383ff" strokeWidth="1" strokeDasharray="2,2" />
        <line x1="15" y1="55" x2="85" y2="55" stroke="#a383ff" strokeWidth="1" strokeDasharray="2,2" />
        <line x1="35" y1="15" x2="35" y2="85" stroke="#a383ff" strokeWidth="1" strokeDasharray="2,2" />
        <line x1="60" y1="15" x2="60" y2="85" stroke="#a383ff" strokeWidth="1" strokeDasharray="2,2" />
        <rect x="20" y="20" width="10" height="10" fill="#5eead4" opacity="0.8" />
        <rect x="40" y="40" width="15" height="10" fill="#5eead4" opacity="0.8" />
        <rect x="65" y="20" width="15" height="30" fill="#a383ff" opacity="0.3" />
        <rect x="20" y="60" width="35" height="20" fill="#a383ff" opacity="0.3" />
      </svg>
    );
  }
  if (type === "vt-ppa") {
    return (
      <svg viewBox="0 0 100 100" className="project-svg-graphic">
        <line x1="15" y1="85" x2="85" y2="85" stroke="#ffffff" strokeWidth="2" />
        <line x1="15" y1="15" x2="15" y2="85" stroke="#ffffff" strokeWidth="2" />
        <path d="M 15,35 Q 40,38 80,80" fill="none" stroke="#a383ff" strokeWidth="2" />
        <path d="M 15,48 Q 45,52 80,82" fill="none" stroke="#5eead4" strokeWidth="2" />
        <path d="M 15,62 Q 50,65 80,84" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3,3" strokeOpacity="0.6" />
        <text x="50" y="30" fill="#a383ff" fontSize="6" fontWeight="bold">LVT</text>
        <text x="60" y="48" fill="#5eead4" fontSize="6" fontWeight="bold">RVT</text>
        <text x="68" y="70" fill="rgba(255,255,255,0.6)" fontSize="6" fontWeight="bold">HVT</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="project-svg-graphic">
      <rect x="20" y="20" width="60" height="60" rx="4" fill="none" stroke="#5eead4" strokeWidth="2" />
      <circle cx="50" cy="50" r="15" fill="none" stroke="#a383ff" strokeWidth="2" />
      <line x1="20" y1="50" x2="35" y2="50" stroke="#5eead4" strokeWidth="2" />
      <line x1="65" y1="50" x2="80" y2="50" stroke="#5eead4" strokeWidth="2" />
      <line x1="50" y1="20" x2="50" y2="35" stroke="#5eead4" strokeWidth="2" />
      <line x1="50" y1="65" x2="50" y2="80" stroke="#5eead4" strokeWidth="2" />
      <circle cx="50" cy="50" r="4" fill="#5eead4" />
      <rect x="10" y="45" width="10" height="10" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="1" />
      <rect x="80" y="45" width="10" height="10" fill="rgba(94, 234, 212, 0.1)" stroke="#5eead4" strokeWidth="1" />
    </svg>
  );
};

const DetailedProjects = () => {
  return (
    <div className="detailed-projects-section section-container" id="detailed-projects">
      <div className="detailed-projects-container">
        <h2>
          Detailed <span>Projects</span>
          <br /> & Block Closures
        </h2>

        <div className="companies-timeline">
          {projectData.map((companyGroup, cIdx) => (
            <div className="company-group" key={cIdx}>
              {/* Company Header */}
              <div className="company-header-sticky">
                <div className="company-info-panel">
                  <h3>{companyGroup.company}</h3>
                  <h4>{companyGroup.role}</h4>
                  <span className="timeline-date">{companyGroup.date}</span>
                </div>
              </div>

              {/* Projects List */}
              <div className="company-projects-list">
                {companyGroup.projects.map((project, pIdx) => (
                  <div className="detailed-project-item" key={pIdx}>
                    <div className="project-text-content">
                      <div className="project-title-row">
                        <h3>{project.title}</h3>
                        {"githubUrl" in project && project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-github-link"
                            data-cursor="disable"
                          >
                            <FaGithub /> Repository
                          </a>
                        )}
                      </div>
                      <ul className="project-bullet-points">
                        {project.points.map((pt, ptIdx) => (
                          <li key={ptIdx}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-visual-frame" data-cursor="disable">
                      <div className="visual-container">
                        <div className="grid-overlay"></div>
                        {project.isSvg ? (
                          renderSvgGraphic(project.svgType)
                        ) : (
                          <img src={project.image} alt={project.title} className="project-visual-image" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailedProjects;
