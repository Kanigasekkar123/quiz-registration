import { useState } from "react";

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    email: "",
    phone: "",
  });

  const [qid, setQid] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const generatedQID = "QID" + Date.now();

    const participant = {
      ...formData,
      qid: generatedQID,
      status: "Registered",
    };

    localStorage.setItem(
      generatedQID,
      JSON.stringify(participant)
    );

    setQid(generatedQID);

    setFormData({
      name: "",
      college: "",
      email: "",
      phone: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#4f46e5,#7c3aed)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          width: "450px",
          padding: "35px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#4f46e5",
            marginBottom: "10px",
          }}
        >
          Quiz Registration
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "25px",
          }}
        >
          Register for the Intercollege Quiz Event
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={formData.college}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Register Now
          </button>
        </form>

        {qid && (
          <div
            style={{
              marginTop: "25px",
              padding: "15px",
              background: "#ecfdf5",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: "green" }}>
              Registration Successful 🎉
            </h3>

            <p>Your Unique QID:</p>

            <h2 style={{ color: "#4f46e5" }}>
              {qid}
            </h2>

            <p>
              Save this QID for attendance and
              certificate verification.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "15px",
  boxSizing: "border-box",
};

export default RegisterPage;