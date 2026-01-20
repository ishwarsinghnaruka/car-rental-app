import { useNavigate, useSearchParams } from "react-router-dom";

function CarCard({ car }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleClick = () => {
    // Extract search criteria from URL
    const searchCriteria = {
      location: searchParams.get("location"),
      startDate: searchParams.get("startDate"),
      endDate: searchParams.get("endDate"),
    };

    // Navigate with search criteria in state
    navigate(`/cars/${car.id}`, {
      state: { searchCriteria },
    });
  };

  return (
    <div style={styles.card} onClick={handleClick}>
      <img src={car.imageUrl} alt={car.name} style={styles.image} />

      <div style={styles.content}>
        <h3 style={styles.name}>{car.name}</h3>

        <div style={styles.details}>
          <span style={styles.badge}>{car.type}</span>
          <span style={styles.detail}>• {car.transmission}</span>
          <span style={styles.detail}>• {car.seats} seats</span>
        </div>

        <div style={styles.rating}>
          <span style={styles.star}>★</span>
          <span style={styles.ratingValue}>{car.rating}</span>
          <span style={styles.reviews}>({car.reviewCount} reviews)</span>
        </div>

        <div style={styles.footer}>
          <div style={styles.price}>
            <span style={styles.priceAmount}>₹{car.pricePerDay}</span>
            <span style={styles.priceLabel}>/day</span>
          </div>

          <button style={styles.button} onClick={handleClick}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    ":hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    },
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "16px",
  },
  name: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#1a202c",
  },
  details: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "12px",
    fontSize: "14px",
    color: "#718096",
  },
  badge: {
    backgroundColor: "#e6f2ff",
    color: "#667eea",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "600",
  },
  detail: {
    fontSize: "13px",
  },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    marginBottom: "16px",
  },
  star: {
    color: "#fbbf24",
    fontSize: "18px",
  },
  ratingValue: {
    fontWeight: "bold",
    color: "#1a202c",
  },
  reviews: {
    fontSize: "14px",
    color: "#718096",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "12px",
    borderTop: "1px solid #e2e8f0",
  },
  price: {
    display: "flex",
    alignItems: "baseline",
    gap: "4px",
  },
  priceAmount: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1a202c",
  },
  priceLabel: {
    fontSize: "14px",
    color: "#718096",
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default CarCard;
