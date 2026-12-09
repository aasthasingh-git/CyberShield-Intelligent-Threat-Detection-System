
import { useEffect, useState } from "react";
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Monitor,
  Cloud,
  Network,
  BrainCircuit,
  FileText,
  Settings,
  Bell,
  LockKeyhole,
  Activity,
  ShieldCheck,
  Globe,
  Search
} from "lucide-react";

import "./App.css";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health")
      .then((response) => {
        if (!response.ok) throw new Error("Backend unavailable");
        return response.json();
      })
      .then((data) => setBackendStatus(data.status))
      .catch(() => setBackendStatus("Disconnected"));
  }, []);

  const attacks = [
    { name: "Malware", value: 38.7, color: "#ef3348" },
    { name: "Phishing", value: 24.1, color: "#ed6545" },
    { name: "Exploits", value: 17.3, color: "#e99a38" },
    { name: "Unauthorized Access", value: 12.6, color: "#d9b34b" },
    { name: "Other", value: 7.3, color: "#16a879" }
  ];

  const events = [
    { level: "CRITICAL", title: "Ransomware Detected", detail: "Endpoint: FIN-LAPTOP-32", time: "14:35:22" },
    { level: "HIGH", title: "Unauthorized Access Attempt", detail: "User: admin@corporate.com", time: "14:35:18" },
    { level: "HIGH", title: "Malicious IP Connection Blocked", detail: "Suspicious network activity", time: "14:35:15" },
    { level: "MEDIUM", title: "Suspicious File Behaviour", detail: "File: invoice_update.exe", time: "14:35:10" },
    { level: "LOW", title: "Phishing Email Quarantined", detail: "Email security event", time: "14:35:05" }
  ];

  const infrastructure = [
    { name: "ENDPOINTS", icon: Monitor, count: "7,892", risk: "23" },
    { name: "CLOUD SYSTEMS", icon: Cloud, count: "1,256", risk: "8" },
    { name: "NETWORK", icon: Network, count: "4,325", risk: "17" }
  ];

  return (
    <div className="soc-app">
      <header className="soc-topbar">
        <div className="soc-brand">
          <div className="soc-logo"><Shield size={27} /></div>
          <div>
            <h2>CyberShield AI</h2>
            <span>REAL-TIME THREAT INTELLIGENCE</span>
          </div>
        </div>

        <nav className="soc-nav">
          <a className="selected"><LayoutDashboard size={15} /> DASHBOARD</a>
          <a><AlertTriangle size={15} /> THREATS</a>
          <a><Monitor size={15} /> ENDPOINTS</a>
          <a><Cloud size={15} /> CLOUD</a>
          <a><Network size={15} /> NETWORK</a>
          <a><BrainCircuit size={15} /> INTELLIGENCE</a>
          <a><FileText size={15} /> REPORTS</a>
          <a><Settings size={15} /> SETTINGS</a>
        </nav>

        <div className="soc-top-actions">
          <Bell size={19} />
          <span className="api-indicator">
            <i /> API {backendStatus}
          </span>
        </div>
      </header>

      <main className="soc-layout">

        {/* LEFT COLUMN */}
        <aside className="left-column">

          <section className="panel threat-overview">
            <h3>THREAT OVERVIEW</h3>
            <p>Real-time threat summary</p>

            <div className="threat-chart">
              <svg viewBox="0 0 300 75" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="threatFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ed334b" stopOpacity=".35" />
                    <stop offset="100%" stopColor="#ed334b" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 47 L20 38 L38 43 L55 30 L72 40 L90 25 L108 37 L125 29 L145 35 L160 20 L180 31 L200 16 L220 28 L240 12 L260 24 L280 10 L300 17 L300 75 L0 75 Z"
                  fill="url(#threatFill)"
                />
                <path
                  d="M0 47 L20 38 L38 43 L55 30 L72 40 L90 25 L108 37 L125 29 L145 35 L160 20 L180 31 L200 16 L220 28 L240 12 L260 24 L280 10 L300 17"
                  fill="none"
                  stroke="#ef3348"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="threat-numbers">
              <div><span>TOTAL THREATS</span><strong>24,387</strong><small className="red">↑ 12.4%</small></div>
              <div><span>HIGH</span><strong>1,934</strong><small className="red">↑ 5.3%</small></div>
              <div><span>MEDIUM</span><strong>4,387</strong><small className="orange">↑ 3.2%</small></div>
              <div><span>LOW</span><strong>17,638</strong><small className="green">↓ 1.1%</small></div>
            </div>
          </section>

          <section className="panel active-threats">
            <h3>ACTIVE THREATS</h3>
            <p>By severity</p>

            <div className="severity-content">
              <div className="donut-chart">
                <div className="donut-center">
                  <strong>24,387</strong>
                  <span>TOTAL</span>
                </div>
              </div>

              <div className="severity-legend">
                <div><i className="critical-dot" /> Critical <b>428</b></div>
                <div><i className="high-dot" /> High <b>1,934</b></div>
                <div><i className="medium-dot" /> Medium <b>4,387</b></div>
                <div><i className="low-dot" /> Low <b>17,638</b></div>
              </div>
            </div>
          </section>

          <section className="panel activity-feed">
            <h3>THREAT ACTIVITY FEED</h3>
            <p>Live updates · Demo data</p>

            {events.map((event) => (
              <div className="event-row" key={event.title}>
                <span className={`severity-tag ${event.level.toLowerCase()}`}>
                  {event.level}
                </span>
                <div className="event-info">
                  <strong>{event.title}</strong>
                  <span>{event.detail}</span>
                </div>
                <time>{event.time}</time>
              </div>
            ))}
          </section>
        </aside>

        {/* CENTRE COLUMN */}
        <section className="center-column">

          <section className="panel map-panel">
            <div className="panel-heading">
              <div>
                <h3>GLOBAL THREAT MAP</h3>
                <p>Real-time attack visualization</p>
              </div>
              <span className="map-filter">All Threats⌄</span>
            </div>

            <div className="map-visual">
              <Globe className="map-globe" size={210} strokeWidth={0.5} />
              <div className="map-grid-lines" />
              <span className="map-pulse pulse-one" />
              <span className="map-pulse pulse-two" />
              <span className="map-pulse pulse-three" />
              <span className="map-pulse pulse-four" />
              <span className="map-pulse pulse-five" />

              <div className="shield-core">
                <ShieldCheck size={100} strokeWidth={1.3} />
                <LockKeyhole className="core-lock" size={37} />
              </div>
            </div>

            <div className="protected-message">
              <strong> SYSTEM PROTECTED </strong>
              <span>AI THREAT DETECTION ACTIVE</span>
            </div>
          </section>

          <section className="infrastructure-grid">
            {infrastructure.map((item) => {
              const Icon = item.icon;
              return (
                <div className="panel infrastructure-card" key={item.name}>
                  <div className="infrastructure-heading">
                    <div>
                      <h3>{item.name}</h3>
                      <p>Security status</p>
                    </div>
                    <ShieldCheck size={17} className="green-icon" />
                  </div>

                  <div className="infrastructure-info">
                    <Icon size={37} />
                    <div>
                      <span className="green">Protected</span>
                      <strong>{item.count}</strong>
                      <small>At Risk <b>{item.risk}</b></small>
                    </div>
                  </div>

                  <div className="mini-chart">
                    <Activity size={100} />
                  </div>
                </div>
              );
            })}
          </section>
        </section>

        {/* RIGHT COLUMN */}
        <aside className="right-column">

          <section className="panel detection-engine">
            <h3>THREAT DETECTION ENGINE</h3>
            <p>AI-powered analysis</p>

            <div className="engine-content">
              <div className="brain-visual">
                <BrainCircuit size={115} strokeWidth={0.8} />
              </div>
              <div className="engine-list">
                <div><Activity /><span>Behavior Analysis<small>Scanning...</small></span></div>
                <div><Search /><span>Anomaly Detection<small>Scanning...</small></span></div>
                <div><BrainCircuit /><span>ML Classification<small>Scanning...</small></span></div>
                <div><Shield /><span>Threat Correlation<small>Scanning...</small></span></div>
              </div>
            </div>

            <div className="processing-row">
              <span>Processing...</span>
              <b>87%</b>
            </div>
            <div className="progress-track"><div /></div>
          </section>

          <section className="panel attack-vectors">
            <h3>TOP ATTACK VECTORS</h3>
            <p>By percentage · Demo data</p>

            {attacks.map((attack) => (
              <div className="attack-row" key={attack.name}>
                <span>{attack.name}</span>
                <div className="attack-track">
                  <div style={{ width: `${attack.value}%`, background: attack.color }} />
                </div>
                <b>{attack.value}%</b>
              </div>
            ))}
          </section>

          <section className="panel compliance-panel">
            <h3>COMPLIANCE STATUS</h3>
            <p>Security compliance overview</p>

            <div className="compliance-grid">
              {["ISO 27001", "SOC 2", "GDPR", "HIPAA"].map((item) => (
                <div key={item}>
                  <div className="compliance-ring"><ShieldCheck size={23} /></div>
                  <strong>{item}</strong>
                  <span>Compliant*</span>
                </div>
              ))}
            </div>
            <small className="compliance-note">*Illustrative dashboard placeholders</small>
            <button className="compliance-button">View Compliance Report</button>
          </section>
        </aside>

      </main>
    </div>
  );
}

export default App;
