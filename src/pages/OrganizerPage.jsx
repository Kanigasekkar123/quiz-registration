import { useEffect, useState } from "react";

function OrganizerPage() {
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    loadParticipants();
  }, []);

  const loadParticipants = () => {
    const data = [];

    for (let key in localStorage) {
      if (key.startsWith("QID")) {
        const participant = JSON.parse(
          localStorage.getItem(key)
        );

        data.push(participant);
      }
    }

    setParticipants(data);
  };

  const updateStatus = (qid, status) => {
    const participant = JSON.parse(
      localStorage.getItem(qid)
    );

    participant.status = status;

    localStorage.setItem(
      qid,
      JSON.stringify(participant)
    );

    loadParticipants();
  };

  const registeredCount = participants.filter(
    (p) => p.status === "Registered"
  ).length;

  const attendedCount = participants.filter(
    (p) => p.status === "Attended"
  ).length;

  const certifiedCount = participants.filter(
    (p) => p.status === "Certified"
  ).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background:
          "linear-gradient(135deg,#050816,#0f172a,#1e1b4b)",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
        }}
      >
        Organizer Dashboard
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#cbd5e1",
        }}
      >
        Quizzers Anonymous Club
      </p>

      {/* Statistics */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        <StatCard
          title="Total"
          value={participants.length}
          color="#2563eb"
        />

        <StatCard
          title="Registered"
          value={registeredCount}
          color="#f59e0b"
        />

        <StatCard
          title="Attended"
          value={attendedCount}
          color="#8b5cf6"
        />

        <StatCard
          title="Certified"
          value={certifiedCount}
          color="#22c55e"
        />
      </div>

      {/* Participant Cards */}

      <div
        style={{
          marginTop: "40px",
        }}
      >
        {participants.length === 0 ? (
          <h2
            style={{
              textAlign: "center",
            }}
          >
            No Registrations Yet
          </h2>
        ) : (
          participants.map((p) => (
            <div
              key={p.qid}
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                padding: "25px",
                borderRadius: "20px",
                marginBottom: "20px",
                border:
                  "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h2>{p.name}</h2>

              <p>
                <strong>College:</strong>{" "}
                {p.college}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {p.email}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {p.phone}
              </p>

              <p>
                <strong>QID:</strong>{" "}
                {p.qid}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color:
                      p.status === "Certified"
                        ? "#22c55e"
                        : p.status === "Attended"
                        ? "#a855f7"
                        : "#f59e0b",
                    fontWeight: "bold",
                  }}
                >
                  {p.status}
                </span>
              </p>

              <div
                style={{
                  marginTop: "15px",
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() =>
                    updateStatus(
                      p.qid,
                      "Attended"
                    )
                  }
                  style={{
                    padding: "12px 20px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#8b5cf6",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Mark Attended
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      p.qid,
                      "Certified"
                    )
                  }
                  style={{
                    padding: "12px 20px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#22c55e",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Mark Certified
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background:
          "rgba(255,255,255,0.08)",
        padding: "25px",
        borderRadius: "20px",
        width: "220px",
        textAlign: "center",
        borderTop: `5px solid ${color}`,
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color,
          fontSize: "45px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default OrganizerPage;