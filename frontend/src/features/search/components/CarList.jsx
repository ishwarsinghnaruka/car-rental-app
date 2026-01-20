import CarCard from "./CarCard";

function CarList({ cars }) {
  console.log("cars found:", cars);
  if (!cars || cars.length === 0) {
    return (
      <div style={styles.empty}>
        <h2 style={styles.emptyTitle}>No cars found</h2>
        <p style={styles.emptyText}>Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "24px",
    padding: "20px 0",
  },
  empty: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#718096",
  },
  emptyTitle: {
    fontSize: "24px",
    marginBottom: "8px",
  },
  emptyText: {
    fontSize: "16px",
  },
};

export default CarList;
