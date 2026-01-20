import { useNavigate } from "react-router-dom";
import SearchForm from "../components/SearchForm";

function HomePage() {
  const navigate = useNavigate();

  const handleSearch = (searchCriteria) => {
    // Navigate to search results with criteria in URL
    const params = new URLSearchParams({
      location: searchCriteria.location,
      startDate: searchCriteria.startDate,
      endDate: searchCriteria.endDate,
    });

    navigate(`/search?${params.toString()}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Find Your Perfect Ride</h1>
        <p style={styles.subtitle}>Choose from hundreds of cars across India</p>

        <SearchForm onSearch={handleSearch} />
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  hero: {
    textAlign: "center",
    maxWidth: "800px",
    width: "100%",
  },
  title: {
    fontSize: "48px",
    color: "white",
    marginBottom: "16px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "20px",
    color: "rgba(255,255,255,0.9)",
    marginBottom: "40px",
  },
};

export default HomePage;
