import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    // Redirect if no booking data
    if (!booking) {
      navigate("/");
    }
  }, [booking, navigate]);

  if (!booking) {
    return null;
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Success Icon */}
        <div style={styles.iconContainer}>
          <div style={styles.checkmark}>✓</div>
        </div>

        {/* Success Message */}
        <h1 style={styles.title}>Booking Confirmed!</h1>
        <p style={styles.subtitle}>
          Your booking has been successfully confirmed
        </p>

        {/* Booking ID */}
        <div style={styles.bookingId}>
          <span style={styles.label}>Booking ID:</span>
          <span style={styles.value}>{booking.id}</span>
        </div>

        {/* Booking Details */}
        <div style={styles.details}>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Location:</span>
            <span style={styles.detailValue}>{booking.location}</span>
          </div>

          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Pickup Date:</span>
            <span style={styles.detailValue}>
              {formatDate(booking.startDate)}
            </span>
          </div>

          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Return Date:</span>
            <span style={styles.detailValue}>
              {formatDate(booking.endDate)}
            </span>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Total Amount:</span>
            <span style={{ ...styles.detailValue, ...styles.totalAmount }}>
              ₹{booking.totalPrice}
            </span>
          </div>
        </div>

        {/* Confirmation Email Notice */}
        <div style={styles.notice}>
          <p style={styles.noticeText}>
            📧 A confirmation email has been sent to{" "}
            <strong>{booking.customerEmail}</strong>
          </p>
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button
            style={styles.primaryButton}
            onClick={() => navigate("/bookings")}
          >
            View My Bookings
          </button>

          <button style={styles.secondaryButton} onClick={() => navigate("/")}>
            Book Another Car
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f7fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "white",
    padding: "48px",
    borderRadius: "16px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    width: "100%",
    textAlign: "center",
  },
  iconContainer: {
    marginBottom: "24px",
  },
  checkmark: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    backgroundColor: "#48bb78",
    color: "white",
    fontSize: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    fontWeight: "bold",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#718096",
    marginBottom: "32px",
  },
  bookingId: {
    backgroundColor: "#f7fafc",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "32px",
  },
  label: {
    fontSize: "14px",
    color: "#718096",
    display: "block",
    marginBottom: "4px",
  },
  value: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#667eea",
  },
  details: {
    textAlign: "left",
    marginBottom: "24px",
    padding: "24px",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
  },
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "16px",
  },
  detailLabel: {
    color: "#718096",
  },
  detailValue: {
    color: "#1a202c",
    fontWeight: "500",
  },
  divider: {
    height: "1px",
    backgroundColor: "#e2e8f0",
    margin: "16px 0",
  },
  totalAmount: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#667eea",
  },
  notice: {
    backgroundColor: "#ebf8ff",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "32px",
    border: "1px solid #bee3f8",
  },
  noticeText: {
    fontSize: "14px",
    color: "#2c5282",
    margin: 0,
  },
  actions: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
  },
  primaryButton: {
    padding: "12px 32px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#667eea",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  secondaryButton: {
    padding: "12px 32px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#667eea",
    backgroundColor: "white",
    border: "2px solid #667eea",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default SuccessPage;
