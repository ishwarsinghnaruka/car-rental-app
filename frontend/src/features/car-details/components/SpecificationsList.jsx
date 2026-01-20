function SpecificationsList({ car }) {
  const specs = [
    { label: "Type", value: car.type },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel Type", value: car.fuelType },
    { label: "Seats", value: `${car.seats} passengers` },
    { label: "Luggage", value: `${car.luggage} bags` },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Specifications</h2>

      <div style={styles.grid}>
        {specs.map((spec, index) => (
          <div key={index} style={styles.spec}>
            <span style={styles.label}>{spec.label}</span>
            <span style={styles.value}>{spec.value}</span>
          </div>
        ))}
      </div>

      <div style={styles.features}>
        <h3 style={styles.featuresTitle}>Features</h3>
        <div style={styles.featureGrid}>
          {car.features.map((feature, index) => (
            <div key={index} style={styles.feature}>
              <span style={styles.checkmark}>✓</span>
              <span>{feature}</span>
            </div>
          ))}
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
    marginBottom: "24px",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#1a202c",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "32px",
  },
  spec: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  label: {
    fontSize: "14px",
    color: "#718096",
    fontWeight: "500",
  },
  value: {
    fontSize: "16px",
    color: "#1a202c",
    fontWeight: "600",
  },
  features: {
    borderTop: "1px solid #e2e8f0",
    paddingTop: "24px",
  },
  featuresTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "16px",
    color: "#1a202c",
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px",
  },
  feature: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "15px",
    color: "#4a5568",
  },
  checkmark: {
    color: "#48bb78",
    fontWeight: "bold",
    fontSize: "18px",
  },
};

export default SpecificationsList;
