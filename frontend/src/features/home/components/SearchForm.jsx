import { useState } from "react";

function SearchForm({ onSearch }) {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!startDate) {
      newErrors.startDate = "Start date is required";
    }

    if (!endDate) {
      newErrors.endDate = "End date is required";
    }

    if (startDate && endDate && new Date(endDate) <= new Date(startDate)) {
      newErrors.endDate = "End date must be after start date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSearch({ location, startDate, endDate });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formRow}>
        <div style={styles.formGroup}>
          <input
            type="text"
            placeholder="Enter city (e.g., Mumbai, Delhi)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={styles.input}
          />
          {errors.location && (
            <span style={styles.error}>{errors.location}</span>
          )}
        </div>

        <div style={styles.formGroup}>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            style={styles.input}
          />
          {errors.startDate && (
            <span style={styles.error}>{errors.startDate}</span>
          )}
        </div>

        <div style={styles.formGroup}>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            min={startDate || new Date().toISOString().split("T")[0]}
            style={styles.input}
          />
          {errors.endDate && <span style={styles.error}>{errors.endDate}</span>}
        </div>

        <button type="submit" style={styles.button}>
          Search Cars
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
  },
  formRow: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr auto",
    gap: "16px",
    alignItems: "start",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  input: {
    padding: "12px 16px",
    fontSize: "16px",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  button: {
    padding: "12px 32px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "white",
    background: "#667eea",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.2s",
    height: "48px",
  },
  error: {
    color: "#e53e3e",
    fontSize: "14px",
  },
};

export default SearchForm;
