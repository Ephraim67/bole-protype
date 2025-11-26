import React, { useState, useEffect } from "react";
import { Users, Wifi, WifiOff, QrCode, BarChart3, LogOut, CheckCircle } from "lucide-react";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [online, setOnline] = useState(false);
  
  const [staffName, setStaffName] = useState("");
  const [loginTime, setLoginTime] = useState("");
  
  const [scanned, setScanned] = useState(null);
  const [syncQueue, setSyncQueue] = useState([]);
  const [allScans, setAllScans] = useState([]);
  const [staffStats, setStaffStats] = useState({});

  const sampleNames = ["Emeka Okafor", "Chioma Nwankwo", "Adesola Williams", "Fatima Ibrahim", "Chidi Okonkwo", "francis okafor"];

  useEffect(() => {
    const sampleStats = {
      "Tekena Teken": { scans: 45, loginTime: "10:30 AM" },
      "Jane Smith": { scans: 38, loginTime: "10:15 AM" },
      "Mike Johnson": { scans: 52, loginTime: "9:45 AM" }
    };
    setStaffStats(sampleStats);
  }, []);

  const handleLogin = () => {
    if (!staffName.trim()) {
      alert("Please enter your name");
      return;
    }

    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setLoginTime(time);

    if (!staffStats[staffName]) {
      setStaffStats({
        ...staffStats,
        [staffName]: { scans: 0, loginTime: time }
      });
    }

    setPage("dashboard");
  };

  const simulateScan = () => {
    const now = new Date().toLocaleString();
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];

    const fakeTicket = {
      id: Math.floor(Math.random() * 100000),
      name: randomName,
      status: online ? "Checked-In" : "Pending Sync",
      scannedBy: staffName,
      scannedAt: now,
      loginTime: loginTime,
    };

    setScanned(fakeTicket);
    setAllScans([fakeTicket, ...allScans]);
    
    if (!online) {
      setSyncQueue([...syncQueue, fakeTicket]);
    }

    setStaffStats({
      ...staffStats,
      [staffName]: {
        ...staffStats[staffName],
        scans: (staffStats[staffName]?.scans || 0) + 1
      }
    });

    setTimeout(() => setScanned(null), 3000);
  };

  const syncNow = () => {
    setTimeout(() => {
      console.log("Synced Records:", syncQueue);
      setSyncQueue([]);
      alert(`${syncQueue.length} offline records synced successfully!`);
    }, 1500);
  };

  const handleLogout = () => {
    setPage("login");
    setStaffName("");
    setLoginTime("");
    setScanned(null);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <QrCode className="icon" />
            </div>
            <div>
              <h1 className="app-title">BOLE FESTIVAL</h1>
              <p className="app-subtitle">Check-In System</p>
            </div>
          </div>
          
          <div className="header-actions">
            {/* Network Status */}
            <div className="network-status">
              {online ? (
                <>
                  <Wifi className="icon-sm online" />
                  <span className="status-text online">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="icon-sm offline" />
                  <span className="status-text offline">Offline</span>
                </>
              )}
              <button onClick={() => setOnline(!online)} className="toggle-btn">
                Toggle
              </button>
            </div>

            {page !== "login" && (
              <button onClick={handleLogout} className="logout-btn">
                <LogOut className="icon-sm" />
                Logout
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="main-content">
        {/* LOGIN PAGE */}
        {page === "login" && (
          <div className="login-container">
            <div className="login-card">
              <div className="login-header">
                <div className="login-icon">
                  <Users className="icon-lg" />
                </div>
                <h2 className="login-title">Staff Login</h2>
                <p className="login-text">Enter your name to begin check-in</p>
              </div>

              <input
                type="text"
                placeholder="Enter your full name"
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="input-field"
              />

              <button onClick={handleLogin} className="btn btn-primary btn-full">
                Login
              </button>
            </div>
          </div>
        )}

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <div className="dashboard">
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-content">
                  <div>
                    <p className="stat-label">Your Scans Today</p>
                    <p className="stat-value">{staffStats[staffName]?.scans || 0}</p>
                  </div>
                  <div className="stat-icon green">
                    <CheckCircle className="icon-md" />
                  </div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-content">
                  <div>
                    <p className="stat-label">Login Time</p>
                    <p className="stat-value">{loginTime}</p>
                  </div>
                  <div className="stat-icon blue">
                    <Users className="icon-md" />
                  </div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-content">
                  <div>
                    <p className="stat-label">Pending Sync</p>
                    <p className="stat-value">{syncQueue.length}</p>
                  </div>
                  <div className="stat-icon orange">
                    <WifiOff className="icon-md" />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button onClick={() => setPage("checkin")} className="btn btn-primary btn-lg">
                <QrCode className="icon-sm" />
                Start Check-In
              </button>

              <button onClick={() => setPage("stats")} className="btn btn-dark btn-lg">
                <BarChart3 className="icon-sm" />
                View All Staff Stats
              </button>
            </div>

            {syncQueue.length > 0 && (
              <div className="sync-alert">
                <div className="sync-content">
                  <div className="sync-info">
                    <WifiOff className="icon-sm" />
                    <div>
                      <p className="sync-title">Offline Records Ready</p>
                      <p className="sync-text">{syncQueue.length} records waiting to sync</p>
                    </div>
                  </div>
                  <button
                    onClick={syncNow}
                    disabled={!online}
                    className="btn btn-warning"
                  >
                    Sync Now
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CHECK-IN PAGE */}
        {page === "checkin" && (
          <div className="checkin-container">
            <div className="checkin-card">
              <div className="checkin-header">
                <h2 className="checkin-title">QR Check-In</h2>
                <p className="checkin-text">Scan attendee QR codes — works offline</p>
              </div>

              <button onClick={simulateScan} className="btn btn-primary btn-scan">
                <QrCode className="icon-md" />
                QR Scan
              </button>

              {scanned && (
                <div className="scan-result">
                  <div className="scan-header">
                    <CheckCircle className="icon-md" />
                    <h3 className="scan-title">Check-In Successful</h3>
                  </div>
                  <div className="scan-details">
                    <div className="scan-row">
                      <span className="scan-label">Name:</span>
                      <span className="scan-value">{scanned.name}</span>
                    </div>
                    <div className="scan-row">
                      <span className="scan-label">Ticket ID:</span>
                      <span className="scan-value">{scanned.id}</span>
                    </div>
                    <div className="scan-row">
                      <span className="scan-label">Scanned By:</span>
                      <span className="scan-value">{scanned.scannedBy}</span>
                    </div>
                    <div className="scan-row">
                      <span className="scan-label">Time:</span>
                      <span className="scan-value">{scanned.scannedAt}</span>
                    </div>
                    <div className="scan-row scan-status">
                      <span className="scan-label">Status:</span>
                      <span className={`scan-value ${online ? 'online' : 'offline'}`}>
                        {scanned.status}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <button onClick={() => setPage("dashboard")} className="btn btn-secondary btn-full">
                Back to Dashboard
              </button>
            </div>

            {/* Recent Scans */}
            {allScans.length > 0 && (
              <div className="recent-scans">
                <h3 className="recent-title">Recent Scans</h3>
                <div className="scans-list">
                  {allScans.slice(0, 5).map((scan, idx) => (
                    <div key={idx} className="scan-item">
                      <div>
                        <p className="scan-name">{scan.name}</p>
                        <p className="scan-time">{scan.scannedAt}</p>
                      </div>
                      <span className={`badge ${scan.status === "Checked-In" ? 'success' : 'warning'}`}>
                        {scan.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STATS PAGE */}
        {page === "stats" && (
          <div className="stats-container">
            <div className="stats-card">
              <div className="stats-header">
                <h2 className="stats-title">Staff Activity</h2>
                <p className="stats-text">Real-time scan counts for all staff members</p>
              </div>

              <div className="table-container">
                <table className="stats-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Staff Name</th>
                      <th>Login Time</th>
                      <th>Scans</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(staffStats)
                      .sort(([, a], [, b]) => b.scans - a.scans)
                      .map(([name, stats], idx) => (
                        <tr key={name} className={name === staffName ? 'current-user' : ''}>
                          <td>
                            <div className="rank-cell">
                              {idx === 0 && <span className="medal">🥇</span>}
                              {idx === 1 && <span className="medal">🥈</span>}
                              {idx === 2 && <span className="medal">🥉</span>}
                              <span className="rank-number">#{idx + 1}</span>
                            </div>
                          </td>
                          <td>
                            <div className="name-cell">
                              <div className="avatar">
                                {name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <span className="staff-name">
                                {name}
                                {name === staffName && (
                                  <span className="you-badge">You</span>
                                )}
                              </span>
                            </div>
                          </td>
                          <td className="time-cell">{stats.loginTime}</td>
                          <td>
                            <span className="scan-badge">{stats.scans}</span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              <div className="stats-footer">
                <button onClick={() => setPage("dashboard")} className="btn btn-dark btn-full">
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}