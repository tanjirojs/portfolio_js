import "./styles/About.css";

const kpiStats = [
  { value: "5", unit: "GHz", label: "Glitch-Detector Timing Closure" },
  { value: "2nm", unit: "- 7nm", label: "FinFET & FD-SOI Advanced Nodes" },
  { value: "Google", unit: "& ARM", label: "Tier-1 Production IP Signoff" },
  { value: "6+", unit: "Years", label: "Full RTL-to-GDSII Physical Design" },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Senior Physical Design Engineer currently working as a Physical Implementation Engineer at Semidynamics in Barcelona, Spain (focusing on Static Timing Analysis), with 6+ years of end-to-end RTL-to-GDSII experience across ultra-advanced FinFET and FD-SOI process nodes — 2nm (N2P), 3nm (N3P/N3A), 5nm, 7nm, GF22FDX, TSMC 12ffc, and GF 40nm. Proven track record of owning block-level and subsystem-level physical design closure for high-frequency, power-sensitive IPs delivered to Tier-1 customers including Google and ARM, with a documented achievement of 5GHz timing closure on glitch-detector critical paths. Expert in multi-corner multi-mode (MCMM) Static Timing Analysis (STA), power-grid integrity (static/dynamic IR drop), and Clock Tree Synthesis (CTS) optimization for low-skew, high-speed clock networks. Consistently accelerates tape-out schedules through Python/TCL-driven flow automation, reducing manual design-closure iterations and standardizing methodologies across large cross-functional teams.
        </p>

        <div className="about-status-note">
          <span className="status-badge-mini">Current Role</span>
          <span>Physical Implementation Engineer @ Semidynamics (Barcelona) • Ex-Synopsys • Ex-AlphawaveSemi</span>
        </div>

        <div className="about-kpi-grid">
          {kpiStats.map((stat, idx) => (
            <div className="about-kpi-card" key={idx} data-cursor="disable">
              <div className="kpi-value">
                {stat.value} <span>{stat.unit}</span>
              </div>
              <div className="kpi-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
