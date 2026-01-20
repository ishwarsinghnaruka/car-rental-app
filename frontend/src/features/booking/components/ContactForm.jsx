import { useState } from "react";

function ContactForm({ onSubmit, processing }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    idProof: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Valid email is required";
    }

    if (!formData.phone.match(/^\d{10}$/)) {
      newErrors.phone = "Valid 10-digit phone number required";
    }

    if (!formData.idProof.trim()) {
      newErrors.idProof = "ID proof number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>Contact Information</h2>

      <div style={styles.field}>
        <label style={styles.label}>Full Name *</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          style={styles.input}
          placeholder="Enter your full name"
        />
        {errors.name && <span style={styles.error}>{errors.name}</span>}
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Email *</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          style={styles.input}
          placeholder="your.email@example.com"
        />
        {errors.email && <span style={styles.error}>{errors.email}</span>}
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Phone Number *</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          style={styles.input}
          placeholder="10-digit mobile number"
          maxLength="10"
        />
        {errors.phone && <span style={styles.error}>{errors.phone}</span>}
      </div>

      <div style={styles.field}>
        <label style={styles.label}>
          ID Proof Number (Aadhar/PAN/Driving License) *
        </label>
        <input
          type="text"
          value={formData.idProof}
          onChange={(e) => handleChange("idProof", e.target.value)}
          style={styles.input}
          placeholder="Enter ID proof number"
        />
        {errors.idProof && <span style={styles.error}>{errors.idProof}</span>}
      </div>

      <button type="submit" style={styles.button} disabled={processing}>
        {processing ? "Processing..." : "Confirm Booking"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "24px",
    color: "#1a202c",
  },
  field: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "8px",
    color: "#4a5568",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "16px",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  error: {
    display: "block",
    fontSize: "14px",
    color: "#e53e3e",
    marginTop: "6px",
  },
  button: {
    width: "100%",
    padding: "16px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#667eea",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "8px",
    transition: "background 0.2s",
  },
};

export default ContactForm;
