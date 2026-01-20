import { useNavigate } from "react-router-dom";

function PricingCard({ car, searchCriteria }) {
  const navigate = useNavigate();

  // Calculate rental duration
  const calculateDays = () => {
    if (!searchCriteria?.startDate || !searchCriteria?.endDate) return 1;
    const start = new Date(searchCriteria.startDate);
    const end = new Date(searchCriteria.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const days = calculateDays();
  const totalPrice = car.pricePerDay * days;

  const handleBookNow = () => {
    // Store booking draft in localStorage (temporary until we have backend)
    const bookingDraft = {
      car,
      searchCriteria,
      totalPrice,
    };

    localStorage.setItem("bookingDraft", JSON.stringify(bookingDraft));

    // Navigate to booking page
    navigate("/booking");
  };

  return (
    <div style={styles.card}>
      <div style={styles.priceSection}>
        <span style={styles.price}>₹{car.pricePerDay}</span>
        <span style={styles.perDay}>/day</span>
      </div>

      {searchCriteria && (
        <div style={styles.breakdown}>
          <div style={styles.row}>
            <span>
              ₹{car.pricePerDay} × {days} {days === 1 ? "day" : "days"}
            </span>
            <span>₹{car.pricePerDay * days}</span>
          </div>

          <div style={styles.divider}></div>

          <div style={{ ...styles.row, ...styles.total }}>
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      )}

      <button style={styles.button} onClick={handleBookNow}>
        Book Now
      </button>

      <div style={styles.info}>
        <p style={styles.infoText}>
          ✓ Free cancellation up to 24 hours before pickup
        </p>
        <p style={styles.infoText}>✓ Insurance included</p>
        <p style={styles.infoText}>✓ 24/7 customer support</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    position: "sticky",
    top: "20px",
  },
  priceSection: {
    marginBottom: "20px",
    display: "flex",
    alignItems: "baseline",
    gap: "4px",
  },
  price: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#1a202c",
  },
  perDay: {
    fontSize: "16px",
    color: "#718096",
  },
  breakdown: {
    marginBottom: "20px",
    padding: "16px",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "15px",
    color: "#4a5568",
  },
  divider: {
    height: "1px",
    backgroundColor: "#e2e8f0",
    margin: "12px 0",
  },
  total: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "0",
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
    marginBottom: "20px",
    transition: "background 0.2s",
  },
  info: {
    borderTop: "1px solid #e2e8f0",
    paddingTop: "16px",
  },
  infoText: {
    fontSize: "14px",
    color: "#48bb78",
    marginBottom: "8px",
  },
};

export default PricingCard;
