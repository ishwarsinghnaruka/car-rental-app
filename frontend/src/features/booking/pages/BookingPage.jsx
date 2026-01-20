import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useBooking from "../hooks/useBooking";
import BookingSummary from "../components/BookingSummary";
import ContactForm from "../components/ContactForm";

function BookingPage() {
  const navigate = useNavigate();
  const [bookingDraft, setBookingDraft] = useState(null);
  const { confirmBooking, processing } = useBooking();

  useEffect(() => {
    // Load booking draft from localStorage (set by CarDetailsPage)
    const draft = localStorage.getItem("bookingDraft");

    if (!draft) {
      // No draft found - redirect to home
      navigate("/");
      return;
    }

    try {
      const parsedDraft = JSON.parse(draft);
      setBookingDraft(parsedDraft);
    } catch (error) {
      console.error("Failed to parse booking draft:", error);
      navigate("/");
    }
  }, [navigate]);

  const handleConfirmBooking = async (contactInfo) => {
    if (!bookingDraft) return;

    // ✅ Match backend CreateBookingInput interface
    const bookingData = {
      carId: bookingDraft.car.id,
      startDate: bookingDraft.searchCriteria.startDate,
      endDate: bookingDraft.searchCriteria.endDate,
      pickupLocation: bookingDraft.searchCriteria.location,
      dropoffLocation: bookingDraft.searchCriteria.location, // Same as pickup for now
    };

    try {
      const result = await confirmBooking(bookingData);

      // Clear draft from localStorage
      localStorage.removeItem("bookingDraft");

      // Navigate to success page with enriched booking details
      navigate("/success", {
        state: {
          booking: {
            ...result,
            // Add extra fields for display (not sent to backend)
            carName: bookingDraft.car.name,
            carType: bookingDraft.car.type,
            carImage: bookingDraft.car.imageUrl || bookingDraft.car.images?.[0],
            location: bookingDraft.searchCriteria.location,
            customerName: contactInfo.name,
            customerEmail: contactInfo.email,
          },
        },
      });
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed. Please try again.");
    }
  };

  // Show loading while draft is being loaded
  if (!bookingDraft) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Loading booking details...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 style={styles.title}>Complete Your Booking</h1>
      </div>

      {/* Main Content - Two Column Layout */}
      <div style={styles.content}>
        {/* Left Column - Contact Form */}
        <div style={styles.leftColumn}>
          <ContactForm
            onSubmit={handleConfirmBooking}
            processing={processing}
          />

          <div style={styles.terms}>
            <p style={styles.termsText}>
              By confirming this booking, you agree to our Terms of Service and
              Privacy Policy.
            </p>
          </div>
        </div>

        {/* Right Column - Booking Summary */}
        <div style={styles.rightColumn}>
          <BookingSummary
            car={bookingDraft.car}
            searchCriteria={bookingDraft.searchCriteria}
            totalPrice={bookingDraft.totalPrice}
          />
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
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.5fr 1fr",
    gap: "32px",
  },
  leftColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  rightColumn: {
    display: "flex",
    flexDirection: "column",
  },
  terms: {
    backgroundColor: "white",
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
  },
  termsText: {
    fontSize: "14px",
    color: "#718096",
    lineHeight: "1.5",
    margin: 0,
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
};

export default BookingPage;
