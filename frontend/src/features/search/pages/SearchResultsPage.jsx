import { useSearchParams } from "react-router-dom";
import useSearchCars from "../hooks/useSearchCars";
import CarList from "../components/CarList";

function SearchResultsPage() {
  const [searchParams] = useSearchParams();

  // Extract search criteria from URL
  const criteria = {
    location: searchParams.get("location"),
    startDate: searchParams.get("startDate"),
    endDate: searchParams.get("endDate"),
  };

  // Fetch cars using our custom hook
  const { cars, loading, error } = useSearchCars(criteria);

  // Calculate rental duration
  const calculateDays = () => {
    if (!criteria.startDate || !criteria.endDate) return 0;
    const start = new Date(criteria.startDate);
    const end = new Date(criteria.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const days = calculateDays();

  return (
    <div style={styles.container}>
      {/* Header with search summary */}
      <div style={styles.header}>
        <div style={styles.backLink}>
          <a href="/" style={styles.link}>
            ← Back to Search
          </a>
        </div>

        <div style={styles.summary}>
          <h1 style={styles.title}>Available Cars in {criteria.location}</h1>
          <p style={styles.subtitle}>
            {new Date(criteria.startDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
            {" - "}
            {new Date(criteria.endDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}{" "}
            ({days} {days === 1 ? "day" : "days"})
          </p>
          {!loading && !error && (
            <p style={styles.count}>{cars.length} cars available</p>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p>Searching for available cars...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={styles.error}>
          <h2>⚠️ Unable to load cars</h2>
          <p>Using sample data for now. Backend will be connected later.</p>
        </div>
      )}

      {/* Car List */}
      {!loading && <CarList cars={cars} />}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f7fafc",
    padding: "20px",
  },
  header: {
    maxWidth: "1200px",
    margin: "0 auto",
    marginBottom: "30px",
  },
  backLink: {
    marginBottom: "16px",
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  },
  summary: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#718096",
    marginBottom: "8px",
  },
  count: {
    fontSize: "14px",
    color: "#667eea",
    fontWeight: "600",
  },
  loading: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#718096",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #667eea",
    borderRadius: "50%",
    margin: "0 auto 16px",
    animation: "spin 1s linear infinite",
  },
  error: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
    padding: "40px 20px",
    backgroundColor: "#fff5f5",
    borderRadius: "12px",
    color: "#c53030",
  },
};

export default SearchResultsPage;
