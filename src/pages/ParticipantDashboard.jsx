import { useState } from "react";
import { jsPDF } from "jspdf";

function ParticipantDashboard() {
  const [qid, setQid] = useState("");
  const [participant, setParticipant] = useState(null);

  const searchParticipant = () => {
    const data = localStorage.getItem(qid);

    if (!data) {
      alert("Invalid QID");
      return;
    }

    setParticipant(JSON.parse(data));
  };

  const downloadCertificate = () => {
    const doc = new jsPDF("landscape");

    // Background
    doc.setFillColor(248, 248, 248);
    doc.rect(0, 0, 297, 210, "F");

    // Border
    doc.setDrawColor(25, 25, 112);
    doc.setLineWidth(2);
    doc.rect(5, 5, 287, 200);

    // Header
    doc.setTextColor(25, 25, 112);

    doc.setFont("times", "bold");
    doc.setFontSize(28);

    doc.text(
      "QUIZZERS ANONYMOUS CLUB",
      148,
      25,
      { align: "center" }
    );

    doc.setFontSize(14);

    doc.text(
      "ANNA UNIVERSITY, COLLEGE OF ENGINEERING GUINDY",
      148,
      35,
      { align: "center" }
    );

    doc.setFontSize(40);

    doc.text(
      "CERTIFICATE",
      148,
      65,
      { align: "center" }
    );

    doc.setFontSize(18);

    doc.text(
      "OF PARTICIPATION",
      148,
      78,
      { align: "center" }
    );

    doc.setFontSize(16);

    doc.text(
      "PROUDLY PRESENTED TO",
      148,
      95,
      { align: "center" }
    );

    // Participant Name
    doc.setFont("times", "bold");
    doc.setFontSize(34);

    doc.text(
      participant.name.toUpperCase(),
      148,
      118,
      { align: "center" }
    );

    // Description
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);

    doc.text(
      "For successfully participating in the Intercollege Quiz Competition",
      148,
      135,
      { align: "center" }
    );

    doc.text(
      "organized by Quizzers Anonymous Club",
      148,
      145,
      { align: "center" }
    );

    doc.text(
      "Anna University, College of Engineering Guindy",
      148,
      155,
      { align: "center" }
    );

    // Footer
    doc.setFontSize(12);

    doc.text(
      `QID : ${participant.qid}`,
      20,
      185
    );

    doc.text(
      `Date : ${new Date().toLocaleDateString()}`,
      20,
      195
    );

    doc.setFont("helvetica", "bold");

    doc.text(
      "QID VERIFIED",
      240,
      190
    );

    doc.save(
      `${participant.name}_Certificate.pdf`
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#050816,#0f172a,#1e1b4b)",
        color: "white",
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        Participant Dashboard
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#cbd5e1",
        }}
      >
        Enter your QID to check participation status
      </p>

      <div
        style={{
          maxWidth: "700px",
          margin: "30px auto",
          background: "rgba(255,255,255,0.08)",
          padding: "30px",
          borderRadius: "20px",
          backdropFilter: "blur(10px)",
        }}
      >
        <input
          type="text"
          placeholder="Enter QID"
          value={qid}
          onChange={(e) =>
            setQid(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={searchParticipant}
          style={{
            width: "100%",
            padding: "15px",
            background:
              "linear-gradient(90deg,#9333ea,#2563eb)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search QID
        </button>
      </div>

      {participant && (
        <div
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            background: "rgba(255,255,255,0.08)",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <h2>{participant.name}</h2>

          <p>
            <strong>College:</strong>{" "}
            {participant.college}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {participant.email}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {participant.phone}
          </p>

          <p>
            <strong>QID:</strong>{" "}
            {participant.qid}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  participant.status ===
                  "Certified"
                    ? "#22c55e"
                    : "#f59e0b",
              }}
            >
              {participant.status}
            </span>
          </p>

          {participant.status ===
            "Certified" && (
            <button
              onClick={downloadCertificate}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Download Certificate
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ParticipantDashboard;