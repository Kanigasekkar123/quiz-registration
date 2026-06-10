import { Link } from "react-router-dom";

function LandingPage() {
  const buttonStyle = {
    padding: "18px 28px",
    borderRadius: "15px",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    minWidth: "220px",
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "20px",
    width: "220px",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.1)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#050816,#0f172a,#1e1b4b)",
        color: "white",
        padding: "30px",
      }}
    >
      {/* Navbar */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 40px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "20px",
          marginBottom: "50px",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>
            QUIZZERS ANONYMOUS CLUB
          </h2>

          <small
            style={{
              color: "#cbd5e1",
            }}
          >
            Anna University, College of Engineering Guindy
          </small>
        </div>

        <div>
          <span style={{ marginRight: "20px" }}>
            Home
          </span>

          <span style={{ marginRight: "20px" }}>
            Features
          </span>

          <span>Contact</span>
        </div>
      </div>

      {/* Hero Section */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        <div style={{ flex: 1 }}>
          <p
            style={{
              color: "#a855f7",
              fontWeight: "bold",
              letterSpacing: "2px",
            }}
          >
            WELCOME TO
          </p>

          <h1
            style={{
              fontSize: "70px",
              margin: "10px 0",
              lineHeight: "1",
            }}
          >
            QUIZZERS
            <br />
            <span style={{ color: "#a855f7" }}>
              ANONYMOUS CLUB
            </span>
          </h1>

          <h2>
            Intercollege Quiz Registration Portal
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              maxWidth: "700px",
              fontSize: "18px",
            }}
          >
            Register for exciting quizzes, receive a
            unique QID, track participation status,
            verify attendance, and download your
            participation certificate after organizer
            approval.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              marginTop: "30px",
            }}
          >
            <Link to="/register">
              <button
                style={{
                  ...buttonStyle,
                  background:
                    "linear-gradient(90deg,#9333ea,#7c3aed)",
                }}
              >
                Register Now
              </button>
            </Link>

            <Link to="/dashboard">
              <button
                style={{
                  ...buttonStyle,
                  background:
                    "linear-gradient(90deg,#2563eb,#1d4ed8)",
                }}
              >
                Participant Dashboard
              </button>
            </Link>

            <Link to="/organizer">
              <button
                style={{
                  ...buttonStyle,
                  background:
                    "linear-gradient(90deg,#0f172a,#1e293b)",
                }}
              >
                Organizer Panel
              </button>
            </Link>
          </div>

          <p
            style={{
              marginTop: "20px",
              color: "#94a3b8",
            }}
          >
            🔒 Secure • 📈 Track Status • 🏆
            Certificate Generation
          </p>
        </div>

        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: "220px",
          }}
        >
          🏆
        </div>
      </div>

      {/* Features */}

      <div
        style={{
          marginTop: "80px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "40px",
          }}
        >
          Why Choose Our Portal?
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "25px",
          }}
        >
          <div style={cardStyle}>
            <h3>🎫 Unique QID</h3>
            <p>
              Generate a unique Quiz ID for every
              participant.
            </p>
          </div>

          <div style={cardStyle}>
            <h3>📝 Easy Registration</h3>
            <p>
              Quick and user-friendly registration
              process.
            </p>
          </div>

          <div style={cardStyle}>
            <h3>📊 Track Status</h3>
            <p>
              Monitor Registered, Attended and
              Certified stages.
            </p>
          </div>

          <div style={cardStyle}>
            <h3>✅ Attendance</h3>
            <p>
              Organizers can update attendance
              instantly.
            </p>
          </div>

          <div style={cardStyle}>
            <h3>🏆 Certification</h3>
            <p>
              Download certificates after approval.
            </p>
          </div>
        </div>
      </div>

      {/* Workflow */}

      <div
        style={{
          marginTop: "80px",
          textAlign: "center",
        }}
      >
        <h2>How It Works</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div style={cardStyle}>
            1️⃣ Register
          </div>

          <div style={cardStyle}>
            2️⃣ Receive QID
          </div>

          <div style={cardStyle}>
            3️⃣ Attendance Verification
          </div>

          <div style={cardStyle}>
            4️⃣ Certification
          </div>
        </div>
      </div>

      {/* Footer */}

      <div
        style={{
          marginTop: "100px",
          textAlign: "center",
          borderTop:
            "1px solid rgba(255,255,255,0.1)",
          paddingTop: "30px",
          color: "#cbd5e1",
        }}
      >
        <h2>
          Anna University, College of Engineering
          Guindy
        </h2>

        <p>
          Empowering Knowledge • Igniting Curiosity
        </p>

        <p>
          Quizzers Anonymous Club © 2026
        </p>
      </div>
    </div>
  );
}

export default LandingPage;