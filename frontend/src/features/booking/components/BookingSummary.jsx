function BookingSummary({ car, searchCriteria, totalPrice }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const calculateDays = () => {
    const start = new Date(searchCriteria.startDate);
    const end = new Date(searchCriteria.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const days = calculateDays();

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Booking Summary</h2>

      {/* Car Details */}
      <div style={styles.carSection}>
        <img
          src={car.thumbnail || car.imageUrl || car.imageUrl?.[0]}
          alt={car.name}
          style={styles.carImage}
        />
        <div style={styles.carInfo}>
          <h3 style={styles.carName}>{car.name}</h3>
          <p style={styles.carType}>
            {car.type} • {car.transmission}
          </p>
        </div>
      </div>

      {/* Rental Details */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Rental Details</h3>

        <div style={styles.detail}>
          <span style={styles.label}>Location:</span>
          <span style={styles.value}>{searchCriteria.location}</span>
        </div>

        <div style={styles.detail}>
          <span style={styles.label}>Pickup:</span>
          <span style={styles.value}>
            {formatDate(searchCriteria.startDate)}
          </span>
        </div>

        <div style={styles.detail}>
          <span style={styles.label}>Return:</span>
          <span style={styles.value}>{formatDate(searchCriteria.endDate)}</span>
        </div>

        <div style={styles.detail}>
          <span style={styles.label}>Duration:</span>
          <span style={styles.value}>
            {days} {days === 1 ? "day" : "days"}
          </span>
        </div>
      </div>

      {/* Price Breakdown */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Price Breakdown</h3>

        <div style={styles.detail}>
          <span style={styles.label}>
            ₹{car.pricePerDay} × {days} days
          </span>
          <span style={styles.value}>₹{car.pricePerDay * days}</span>
        </div>

        <div style={styles.detail}>
          <span style={styles.label}>Insurance</span>
          <span style={styles.value}>₹500</span>
        </div>

        <div style={styles.detail}>
          <span style={styles.label}>Service Fee</span>
          <span style={styles.value}>₹200</span>
        </div>

        <div style={styles.divider}></div>

        <div style={{ ...styles.detail, ...styles.total }}>
          <span style={styles.label}>Total</span>
          <span style={styles.value}>₹{totalPrice + 700}</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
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
  carSection: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
    paddingBottom: "24px",
    borderBottom: "1px solid #e2e8f0",
  },
  carImage: {
    width: "120px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  carInfo: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  carName: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "4px",
    color: "#1a202c",
  },
  carType: {
    fontSize: "14px",
    color: "#718096",
  },
  section: {
    marginBottom: "24px",
    paddingBottom: "24px",
    borderBottom: "1px solid #e2e8f0",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "16px",
    color: "#1a202c",
  },
  detail: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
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
    margin: "16px 0",
  },
  total: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "0",
  },
};

export default BookingSummary;
