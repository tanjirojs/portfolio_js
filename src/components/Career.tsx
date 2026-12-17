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
                <h4>B.Tech in ECE</h4>
                <h5>Jalpaiguri Govt. Engg. College (DGPA: 7.44)</h5>
              </div>
              <h3>2016-20</h3>
            </div>
            <p>
              Built solid foundations in VLSI design, CMOS digital circuits, signal processing, and hardware modeling with Python and Advanced Verilog.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Trainee Physical Design</h4>
                <h5>Open-Silicon (later AlphawaveSemi)</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Analyzed project statistics across 12nm, 7nm, and 6nm nodes to evaluate VT cell flavors for PPA optimization. Mastered synthesis, PnR, and physical verification across the full RTL2GDS flow.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Engineer (ASIC)</h4>
                <h5>OpenFive (later AlphawaveSemi)</h5>
              </div>
              <h3>2021-22</h3>
            </div>
            <p>
              Owned PnR and timing convergence for TSMC 12ffc Memory Wrapper (4mm×4mm, 800MHz clock) and GF 40nm Memory Dense block. Implemented custom clock trees, crosstalk reduction fixes, IR analysis, and DRC/LVS/ANT verification.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Engineer I (ASIC)</h4>
                <h5>AlphawaveSemi</h5>
              </div>
              <h3>2023-24</h3>
            </div>
            <p>
              Owned GF-22FDX hierarchical block implementation (3.8M std cells at 500MHz). Developed block-level SDC, integrated eMRAM, PLL, EFUSE, PVT Sensor with automated powerplan, and built custom high-drive H-tree clock networks with superbuffers.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Engineer II (ASIC)</h4>
                <h5>AlphawaveSemi</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Subsystem-level owner for the company's 1st Chiplet product. Guided block owners on pin placement/dimensions, solved low-node congestion, collaborated with RTL/DFT on constraints, and led LEC, DRC, LVS, LDL, PERC, and timing signoff.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior R&D Engineer</h4>
                <h5>Synopsys Inc.</h5>
              </div>
              <h3>2024-2026</h3>
            </div>
            <p>
              Led full RTL-to-GDSII PNR flow and 5GHz timing closure on Glitch Detector IP for ARM and Google across N3P and N2P nodes. Managed SLM Subsystem Soft IP releases and Process Detector PPA closure on SF2A/N3A/N5.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Physical Implementation Engineer</h4>
                <h5>Semidynamics • Barcelona, Spain</h5>
              </div>
              <h3>PRESENT</h3>
            </div>
            <p>
              Joined in Dec 2026 in Barcelona, Spain, currently focusing on Static Timing Analysis (STA), Multi-Corner Multi-Mode (MCMM) timing convergence, SDC constraint validation, and signoff readiness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
