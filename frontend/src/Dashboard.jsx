import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function StatCard({ icon, label, value, color, delay }) {
  return (
    <div style={{
      padding: "20px 22px",
      background: "var(--surface)",
      border: "1px solid var(--border2)",
      borderRadius: 14,
      borderLeft: `3px solid ${color}`,
      animation: `fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) ${delay} both`,
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 80, height: 80,
        background: `radial-gradient(circle at top right, ${color}15, transparent 70%)`,
      }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: `${color}18`,
          border: `1px solid ${color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: color,
        }}>
          {icon}
        </div>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {label}
        </span>
      </div>
      <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--text)", fontWeight: 500 }}>{value}</p>
    </div>
  );
}

function Dashboard() {
  /* ── ORIGINAL LOGIC — UNTOUCHED ── */
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  /* ── UI-only state ── */
  const [time, setTime] = useState(new Date());
  const [confirmLogout, setConfirmLogout] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const decoded = (() => {
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload;
    } catch { return null; }
  })();

  const expiry = decoded?.exp ? new Date(decoded.exp * 1000) : null;
  const isExpired = expiry && expiry < new Date();

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg)",
      color: "var(--text)",
      fontFamily: "var(--sans)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)",
          width: 700, height: 400, borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(79,139,255,0.08) 0%, transparent 65%)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(79,139,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79,139,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }} />
      </div>

      {/* ── Top nav ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 10,
        borderBottom: "1px solid var(--border)",
        background: "rgba(6,8,15,0.85)",
        backdropFilter: "blur(20px)",
        padding: "0 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 60,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: "linear-gradient(135deg, #4f8bff, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 14px rgba(79,139,255,0.3)",
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z"
                stroke="white" strokeWidth="2" fill="rgba(255,255,255,0.2)" />
            </svg>
          </div>
          <span style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", color: "var(--text2)" }}>
            Auth<span style={{ color: "var(--accent)" }}>Vault</span>
          </span>
          <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 6px" }} />
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em" }}>DASHBOARD</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: isExpired ? "var(--danger)" : "var(--accent3)", boxShadow: `0 0 8px ${isExpired ? "var(--danger)" : "var(--accent3)"}` }} />
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: isExpired ? "var(--danger)" : "var(--accent3)", letterSpacing: "0.06em" }}>
              {isExpired ? "SESSION EXPIRED" : "SESSION ACTIVE"}
            </span>
          </div>

          {confirmLogout ? (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text2)" }}>Confirm?</span>
              <button onClick={logout} style={{
                padding: "5px 12px", borderRadius: 7, border: "none",
                background: "var(--danger)", color: "white",
                fontFamily: "var(--mono)", fontSize: 11, fontWeight: 600, cursor: "pointer",
              }}>Yes, logout</button>
              <button onClick={() => setConfirmLogout(false)} style={{
                padding: "5px 12px", borderRadius: 7,
                border: "1px solid var(--border2)",
                background: "transparent", color: "var(--text2)",
                fontFamily: "var(--mono)", fontSize: 11, cursor: "pointer",
              }}>Cancel</button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmLogout(true)}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "7px 14px", borderRadius: 8,
                border: "1px solid var(--border2)",
                background: "rgba(248,113,113,0.06)",
                color: "var(--danger)",
                fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500,
                letterSpacing: "0.06em", cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(248,113,113,0.14)"; e.currentTarget.style.borderColor = "rgba(248,113,113,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(248,113,113,0.06)"; e.currentTarget.style.borderColor = "var(--border2)"; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main style={{ position: "relative", zIndex: 1, maxWidth: 820, margin: "0 auto", padding: "48px 24px" }}>
        {token ? (
          <>
            {/* Hero */}
            <div style={{ marginBottom: 44, animation: "fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.05s both" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                padding: "4px 12px", borderRadius: 100,
                background: "rgba(52,211,153,0.08)",
                border: "1px solid rgba(52,211,153,0.22)",
                marginBottom: 18,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent3)", animation: "glow-pulse 2s ease infinite" }} />
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent3)", letterSpacing: "0.1em" }}>AUTHENTICATED</span>
              </div>

              <h1 style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 400,
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                color: "var(--text)",
                marginBottom: 12,
              }}>
                Welcome to your<br />
                <span style={{
                  background: "linear-gradient(135deg, #4f8bff, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontStyle: "italic",
                }}>
                  secure dashboard
                </span>
              </h1>
              <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--text2)", maxWidth: 480, lineHeight: 1.6 }}>
                You have successfully authenticated via Django REST Framework and MongoDB. Your session is secured with a JWT token.
              </p>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginBottom: 32 }}>
              <StatCard
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.2"/></svg>}
                label="Auth Status"
                value="Verified & Active"
                color="#34d399"
                delay="0.1s"
              />
              <StatCard
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/><polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>}
                label="Current Time"
                value={time.toLocaleTimeString()}
                color="#4f8bff"
                delay="0.15s"
              />
              <StatCard
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>}
                label="Token Expires"
                value={expiry ? expiry.toLocaleString() : "—"}
                color="#a78bfa"
                delay="0.2s"
              />
              <StatCard
                icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.8"/></svg>}
                label="Identifier"
                value={decoded?.email || "Decoded from JWT"}
                color="#f59e0b"
                delay="0.25s"
              />
            </div>

            {/* JWT token display */}
            <div style={{
              background: "var(--surface)",
              border: "1px solid var(--border2)",
              borderRadius: 16,
              padding: "22px 24px",
              animation: "fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.3s both",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text2)", letterSpacing: "0.08em" }}>JWT TOKEN</span>
                </div>
                <button
                  onClick={() => { navigator.clipboard.writeText(token); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "4px 12px", borderRadius: 6,
                    border: "1px solid var(--border2)",
                    background: "transparent", color: "var(--text2)",
                    fontFamily: "var(--mono)", fontSize: 11, cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--text2)"; }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2"/></svg>
                  Copy
                </button>
              </div>
              <div style={{
                fontFamily: "var(--mono)", fontSize: 11,
                color: "var(--muted)",
                wordBreak: "break-all",
                lineHeight: 1.8,
                padding: "12px 14px",
                background: "rgba(0,0,0,0.3)",
                borderRadius: 8,
                border: "1px solid var(--border)",
                userSelect: "all",
              }}>
                {token.slice(0, 60)}
                <span style={{ color: "var(--accent2)" }}>…</span>
                {token.slice(-20)}
              </div>
            </div>

            {/* Stack info */}
            <div style={{
              marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10,
              animation: "fadeIn 0.5s ease 0.4s both",
            }}>
              {[
                { label: "Vite + React", color: "#4f8bff" },
                { label: "Django REST Framework", color: "#a78bfa" },
                { label: "MongoDB + PyMongo", color: "#34d399" },
                { label: "bcrypt", color: "#f59e0b" },
                { label: "JWT Auth", color: "#f87171" },
              ].map(({ label, color }) => (
                <div key={label} style={{
                  padding: "5px 12px",
                  borderRadius: 100,
                  background: `${color}10`,
                  border: `1px solid ${color}25`,
                  fontFamily: "var(--mono)", fontSize: 11,
                  color: color, letterSpacing: "0.05em",
                }}>
                  {label}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Not logged in state */
          <div style={{
            textAlign: "center",
            padding: "80px 24px",
            animation: "fadeUp 0.5s ease both",
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "rgba(248,113,113,0.1)",
              border: "1px solid rgba(248,113,113,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 20px",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#f87171" strokeWidth="1.8"/>
                <path d="M12 8v4M12 16h.01" stroke="#f87171" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: "var(--text)", marginBottom: 10 }}>
              Not authenticated
            </h2>
            <p style={{ fontFamily: "var(--sans)", color: "var(--text2)", fontSize: 14, marginBottom: 24 }}>
              Please sign in to access this page
            </p>
            <a href="/login" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "11px 24px", borderRadius: 10,
              background: "linear-gradient(135deg, #4f8bff, #a78bfa)",
              color: "white", fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
              textDecoration: "none",
              boxShadow: "0 0 24px rgba(79,139,255,0.3)",
            }}>
              Go to Login →
            </a>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;