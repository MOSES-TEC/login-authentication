import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

/* ── tiny shared UI helpers (inline so no extra files needed) ── */
function FloatingOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      <div style={{
        position: "absolute", top: "15%", left: "10%",
        width: 520, height: 520, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(79,139,255,0.13) 0%, transparent 70%)",
        animation: "orb1 12s ease-in-out infinite",
        filter: "blur(2px)",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "8%",
        width: 420, height: 420, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.10) 0%, transparent 70%)",
        animation: "orb2 16s ease-in-out infinite",
        filter: "blur(2px)",
      }} />
      {/* Grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(79,139,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(79,139,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "52px 52px",
      }} />
    </div>
  );
}

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: "linear-gradient(135deg, #4f8bff, #a78bfa)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 20px rgba(79,139,255,0.35)",
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z"
            stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(255,255,255,0.15)" />
        </svg>
      </div>
      <span style={{
        fontFamily: "var(--mono)", fontSize: 13, fontWeight: 600,
        letterSpacing: "0.08em", color: "var(--text2)",
        textTransform: "uppercase",
      }}>
        Auth<span style={{ color: "var(--accent)" }}>Vault</span>
      </span>
    </div>
  );
}

function Login() {
  /* ── ORIGINAL LOGIC — UNTOUCHED ── */
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  /* ── UI-only state ── */
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        form
      );

      localStorage.setItem("token", res.data.token);

      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 800);

    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg)",
      padding: "24px",
      position: "relative",
    }}>
      <FloatingOrbs />

      <div style={{
        width: "100%", maxWidth: 440,
        position: "relative", zIndex: 1,
        animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
      }}>
        <Logo />

        {/* Card */}
        <div style={{
          background: "linear-gradient(145deg, var(--surface) 0%, var(--bg2) 100%)",
          border: "1px solid var(--border2)",
          borderRadius: 20,
          padding: "36px 36px 32px",
          boxShadow: "0 0 0 1px rgba(79,139,255,0.06), 0 24px 60px rgba(0,0,0,0.5), 0 0 80px rgba(79,139,255,0.06)",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Top shimmer line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1,
            background: "linear-gradient(90deg, transparent, rgba(79,139,255,0.6), rgba(167,139,250,0.6), transparent)",
          }} />

          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              padding: "4px 12px", borderRadius: 100,
              background: "rgba(79,139,255,0.08)",
              border: "1px solid rgba(79,139,255,0.2)",
              marginBottom: 14,
              animation: "badge-pop 0.5s ease 0.2s both",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent3)", animation: "glow-pulse 2s ease infinite" }} />
              <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", letterSpacing: "0.1em" }}>SECURE LOGIN</span>
            </div>

            <h1 style={{
              fontFamily: "var(--serif)",
              fontSize: 30, fontWeight: 400,
              color: "var(--text)",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}>
              Welcome back
            </h1>
            <p style={{
              marginTop: 6,
              fontFamily: "var(--sans)", fontSize: 13.5,
              color: "var(--text2)", lineHeight: 1.5,
            }}>
              Sign in to your account to continue
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div style={{
              marginBottom: 18,
              padding: "11px 14px",
              background: "rgba(248,113,113,0.08)",
              border: "1px solid rgba(248,113,113,0.25)",
              borderRadius: 10,
              display: "flex", alignItems: "center", gap: 9,
              animation: "fadeIn 0.3s ease",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#f87171" strokeWidth="2"/>
                <path d="M12 8v4M12 16h.01" stroke="#f87171" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--danger)" }}>{error}</span>
            </div>
          )}

          {/* Success message */}
          {success && (
            <div style={{
              marginBottom: 18,
              padding: "11px 14px",
              background: "rgba(52,211,153,0.08)",
              border: "1px solid rgba(52,211,153,0.25)",
              borderRadius: 10,
              display: "flex", alignItems: "center", gap: 9,
              animation: "fadeIn 0.3s ease",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent3)" }}>Login successful — redirecting…</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Email field */}
            <div>
              <label style={{
                display: "block", marginBottom: 7,
                fontFamily: "var(--mono)", fontSize: 11,
                color: focusedField === "email" ? "var(--accent)" : "var(--text2)",
                letterSpacing: "0.1em", textTransform: "uppercase",
                transition: "color 0.2s",
              }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  color: focusedField === "email" ? "var(--accent)" : "var(--muted)",
                  transition: "color 0.2s", pointerEvents: "none",
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.8"/>
                    <path d="M2 8l10 6 10-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    background: focusedField === "email" ? "rgba(79,139,255,0.06)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${focusedField === "email" ? "rgba(79,139,255,0.5)" : "var(--border2)"}`,
                    borderRadius: 10,
                    color: "var(--text)",
                    fontFamily: "var(--sans)", fontSize: 14,
                    outline: "none",
                    transition: "all 0.2s ease",
                    boxShadow: focusedField === "email" ? "0 0 0 3px rgba(79,139,255,0.1)" : "none",
                  }}
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label style={{
                display: "block", marginBottom: 7,
                fontFamily: "var(--mono)", fontSize: 11,
                color: focusedField === "password" ? "var(--accent)" : "var(--text2)",
                letterSpacing: "0.1em", textTransform: "uppercase",
                transition: "color 0.2s",
              }}>Password</label>
              <div style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  color: focusedField === "password" ? "var(--accent)" : "var(--muted)",
                  transition: "color 0.2s", pointerEvents: "none",
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </div>
                <input
                  type={showPw ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  onChange={handleChange}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 42px 12px 42px",
                    background: focusedField === "password" ? "rgba(79,139,255,0.06)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${focusedField === "password" ? "rgba(79,139,255,0.5)" : "var(--border2)"}`,
                    borderRadius: 10,
                    color: "var(--text)",
                    fontFamily: "var(--mono)", fontSize: 14, letterSpacing: "0.05em",
                    outline: "none",
                    transition: "all 0.2s ease",
                    boxShadow: focusedField === "password" ? "0 0 0 3px rgba(79,139,255,0.1)" : "none",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  style={{
                    position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--muted)", padding: 2,
                    display: "flex", alignItems: "center",
                  }}
                >
                  {showPw ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading || success}
              style={{
                marginTop: 6,
                width: "100%",
                padding: "13px",
                background: loading || success
                  ? "rgba(79,139,255,0.4)"
                  : "linear-gradient(135deg, #4f8bff 0%, #7c65f7 100%)",
                border: "none",
                borderRadius: 10,
                color: "#fff",
                fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
                letterSpacing: "0.02em",
                cursor: loading || success ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                boxShadow: loading || success ? "none" : "0 0 24px rgba(79,139,255,0.35), 0 4px 12px rgba(0,0,0,0.3)",
                transition: "all 0.2s ease",
                position: "relative", overflow: "hidden",
              }}
              onMouseEnter={e => { if (!loading && !success) e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}
            >
              {!loading && !success && (
                <div style={{
                  position: "absolute", top: 0, left: "-100%", width: "60%", height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                  animation: "shimmer 2.4s ease infinite",
                }} />
              )}
              {loading ? (
                <>
                  <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                  Signing in…
                </>
              ) : success ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Done!
                </>
              ) : "Sign In"}
            </button>
          </form>

          {/* Footer link */}
          <div style={{
            marginTop: 24,
            paddingTop: 22,
            borderTop: "1px solid var(--border)",
            textAlign: "center",
          }}>
            <span style={{ fontFamily: "var(--sans)", fontSize: 13.5, color: "var(--text2)" }}>
              Don't have an account?{" "}
            </span>
            <Link to="/" style={{
              fontFamily: "var(--sans)", fontSize: 13.5, fontWeight: 600,
              color: "var(--accent)",
              textDecoration: "none",
              borderBottom: "1px solid rgba(79,139,255,0.35)",
              paddingBottom: 1,
              transition: "color 0.15s, border-color 0.15s",
            }}>
              Create Account →
            </Link>
          </div>
        </div>

        {/* Security badge */}
        <div style={{
          marginTop: 20,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          animation: "fadeIn 0.5s ease 0.4s both",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z" stroke="var(--muted)" strokeWidth="1.5" fill="none"/>
          </svg>
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em" }}>
            Secured with bcrypt + JWT · Django REST Framework · MongoDB
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;