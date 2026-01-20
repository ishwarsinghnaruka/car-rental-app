import { useParams, useLocation, useNavigate } from "react-router-dom";
import useCarDetails from "../hooks/useCarDetails";
import ImageGallery from "../components/ImageGallery";
import SpecificationsList from "../components/SpecificationsList";
import PricingCard from "../components/PricingCard";

function CarDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Get search criteria from navigation state (passed from search page)
  const searchCriteria = location.state?.searchCriteria;

  const { car, loading, error } = useCarDetails(id);
  console.log("id, location, car", id, location, car);
  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Loading car details...</p>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div style={styles.error}>
        <h2>⚠️ Car not found</h2>
        <button style={styles.backButton} onClick={() => navigate("/search")}>
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Back Button */}
      <div style={styles.header}>
        <button style={styles.backLink} onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Left Column - Details */}
        <div style={styles.leftColumn}>
          <h1 style={styles.title}>{car.name}</h1>

          <div style={styles.rating}>
            <span style={styles.star}>★</span>
            <span style={styles.ratingValue}>{car.rating}</span>
            <span style={styles.reviews}>({car.reviewCount} reviews)</span>
          </div>

          <ImageGallery images={car.imageUrl} carName={car.name} />

          <div style={styles.description}>
            <h2 style={styles.sectionTitle}>About this car</h2>
            <p style={styles.descriptionText}>{car.description}</p>
          </div>

          <SpecificationsList car={car} />
        </div>

        {/* Right Column - Pricing */}
        <div style={styles.rightColumn}>
          <PricingCard car={car} searchCriteria={searchCriteria} />
        </div>
      </div>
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
    margin: "0 auto 20px",
  },
  backLink: {
    background: "none",
    border: "none",
    color: "#667eea",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "8px 0",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "32px",
  },
  leftColumn: {
    display: "flex",
    flexDirection: "column",
  },
  rightColumn: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "12px",
  },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "24px",
  },
  star: {
    color: "#fbbf24",
    fontSize: "20px",
  },
  ratingValue: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1a202c",
  },
  reviews: {
    fontSize: "16px",
    color: "#718096",
  },
  description: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    marginBottom: "24px",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "16px",
    color: "#1a202c",
  },
  descriptionText: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#4a5568",
  },
  loading: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#718096",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "16px",
  },
  error: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#c53030",
  },
  backButton: {
    marginTop: "16px",
    padding: "12px 24px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default CarDetailsPage;
