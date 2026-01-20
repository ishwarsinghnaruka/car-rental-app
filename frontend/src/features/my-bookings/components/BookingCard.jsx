import { useState } from "react";

function BookingCard({ booking, onCancel }) {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const calculateDays = () => {
    const start = new Date(booking.startDate);
    const end = new Date(booking.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const getStatusStyle = () => {
    switch (booking.status) {
      case "CONFIRMED":
        return { backgroundColor: "#c6f6d5", color: "#22543d" };
      case "COMPLETED":
        return { backgroundColor: "#e2e8f0", color: "#2d3748" };
      case "CANCELLED":
        return { backgroundColor: "#fed7d7", color: "#742a2a" };
      default:
        return { backgroundColor: "#e2e8f0", color: "#2d3748" };
    }
  };

  const isCancellable = () => {
    if (booking.status !== "CONFIRMED") return false;

    const startDate = new Date(booking.startDate);
    const now = new Date();
    const hoursDiff = (startDate - now) / (1000 * 60 * 60);

    return hoursDiff > 24; // Can cancel if more than 24 hours before pickup
  };

  const handleCancelClick = () => {
    setShowCancelConfirm(true);
  };

  const handleConfirmCancel = () => {
    onCancel(booking.id);
    setShowCancelConfirm(false);
  };

  return (
    <div style={styles.card}>
      {/* Booking Header */}
      <div style={styles.header}>
        <div>
          <span style={styles.bookingId}>Booking ID: {booking.id}</span>
          <span style={{ ...styles.status, ...getStatusStyle() }}>
            {booking.status}
          </span>
        </div>
        <span style={styles.date}>
          Booked on {formatDate(booking.createdAt)}
        </span>
      </div>

      {/* Car Info */}
      <div style={styles.carSection}>
        <img
          src={booking.carImage}
          alt={booking.carName}
          style={styles.carImage}
        />

        <div style={styles.carDetails}>
          <h3 style={styles.carName}>{booking.carName}</h3>
          <p style={styles.carType}>{booking.carType}</p>
        </div>
      </div>

      {/* Booking Details */}
      <div style={styles.details}>
        <div style={styles.detailRow}>
          <span style={styles.label}>📍 Location:</span>
          <span style={styles.value}>{booking.location}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>📅 Pickup:</span>
          <span style={styles.value}>{formatDate(booking.startDate)}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>📅 Return:</span>
          <span style={styles.value}>{formatDate(booking.endDate)}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>⏱️ Duration:</span>
          <span style={styles.value}>{calculateDays()} days</span>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.detailRow}>
          <span style={styles.label}>Total Amount:</span>
          <span style={styles.totalPrice}>₹{booking.totalPrice}</span>
        </div>
      </div>

      {/* Actions */}
      {isCancellable() && (
        <div style={styles.actions}>
          {!showCancelConfirm ? (
            <button style={styles.cancelButton} onClick={handleCancelClick}>
              Cancel Booking
            </button>
          ) : (
            <div style={styles.confirmCancel}>
              <p style={styles.confirmText}>Are you sure you want to cancel?</p>
              <div style={styles.confirmButtons}>
                <button style={styles.confirmYes} onClick={handleConfirmCancel}>
                  Yes, Cancel
                </button>
                <button
                  style={styles.confirmNo}
                  onClick={() => setShowCancelConfirm(false)}
                >
                  No, Keep It
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "16px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "20px",
    paddingBottom: "16px",
    borderBottom: "1px solid #e2e8f0",
  },
  bookingId: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#1a202c",
    marginRight: "12px",
  },
  status: {
    padding: "4px 12px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  date: {
    fontSize: "14px",
    color: "#718096",
  },
  carSection: {
    display: "flex",
    gap: "16px",
    marginBottom: "20px",
  },
  carImage: {
    width: "120px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  carDetails: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  carName: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "4px",
  },
  carType: {
    fontSize: "14px",
    color: "#718096",
  },
  details: {
    marginBottom: "16px",
  },
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    fontSize: "15px",
  },
  label: {
    color: "#718096",
  },
  value: {
    color: "#1a202c",
    fontWeight: "500",
  },
  divider: {
    height: "1px",
    backgroundColor: "#e2e8f0",
    margin: "12px 0",
  },
  totalPrice: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#667eea",
  },
  actions: {
    marginTop: "16px",
    paddingTop: "16px",
    borderTop: "1px solid #e2e8f0",
  },
  cancelButton: {
    padding: "10px 20px",
    backgroundColor: "#fff",
    color: "#e53e3e",
    border: "2px solid #e53e3e",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  confirmCancel: {
    textAlign: "center",
  },
  confirmText: {
    fontSize: "14px",
    color: "#718096",
    marginBottom: "12px",
  },
  confirmButtons: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  confirmYes: {
    padding: "10px 24px",
    backgroundColor: "#e53e3e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  confirmNo: {
    padding: "10px 24px",
    backgroundColor: "#edf2f7",
    color: "#2d3748",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default BookingCard;
