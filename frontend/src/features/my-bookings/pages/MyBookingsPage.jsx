import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useMyBookings from "../hooks/useMyBookings";
import BookingCard from "../components/BookingCard";

function MyBookingsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upcoming");
  const { upcomingBookings, pastBookings, loading, cancelBooking } =
    useMyBookings();

  const displayBookings =
    activeTab === "upcoming" ? upcomingBookings : pastBookings;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <button style={styles.backButton} onClick={() => navigate("/")}>
            ← Home
          </button>
          <h1 style={styles.title}>My Bookings</h1>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p>Loading your bookings...</p>
        </div>
      )}

      {/* Content */}
      {!loading && (
        <>
          {/* Tabs */}
          <div style={styles.tabs}>
            <button
              style={{
                ...styles.tab,
                ...(activeTab === "upcoming" ? styles.activeTab : {}),
              }}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming ({upcomingBookings.length})
            </button>
            <button
              style={{
                ...styles.tab,
                ...(activeTab === "past" ? styles.activeTab : {}),
              }}
              onClick={() => setActiveTab("past")}
            >
              Past ({pastBookings.length})
            </button>
          </div>

          {/* Bookings List */}
          <div style={styles.bookingsList}>
            {displayBookings.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>📅</div>
                <h2 style={styles.emptyTitle}>No {activeTab} bookings</h2>
                <p style={styles.emptyText}>
                  {activeTab === "upcoming"
                    ? "You don't have any upcoming bookings. Start exploring cars!"
                    : "You haven't completed any bookings yet."}
                </p>
                {activeTab === "upcoming" && (
                  <button
                    style={styles.browseButton}
                    onClick={() => navigate("/")}
                  >
                    Browse Cars
                  </button>
                )}
              </div>
            ) : (
              displayBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onCancel={cancelBooking}
                />
              ))
            )}
          </div>
        </>
      )}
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
    margin: "0 auto 30px",
  },
  backButton: {
    background: "none",
    border: "none",
    color: "#667eea",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "8px 0",
    marginBottom: "16px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1a202c",
  },
  loading: {
    maxWidth: "1200px",
    margin: "0 auto",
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
  tabs: {
    maxWidth: "1200px",
    margin: "0 auto 24px",
    display: "flex",
    gap: "16px",
    borderBottom: "2px solid #e2e8f0",
  },
  tab: {
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#718096",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "3px solid transparent",
    cursor: "pointer",
    transition: "all 0.2s",
    marginBottom: "-2px",
  },
  activeTab: {
    color: "#667eea",
    borderBottomColor: "#667eea",
  },
  bookingsList: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  empty: {
    backgroundColor: "white",
    padding: "60px 20px",
    borderRadius: "12px",
    textAlign: "center",
  },
  emptyIcon: {
    fontSize: "64px",
    marginBottom: "16px",
  },
  emptyTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "8px",
  },
  emptyText: {
    fontSize: "16px",
    color: "#718096",
    marginBottom: "24px",
  },
  browseButton: {
    padding: "12px 32px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#667eea",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default MyBookingsPage;
