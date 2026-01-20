import { useState } from "react";

function ImageGallery({ images, carName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  images = [images];
  return (
    <div style={styles.container}>
      {/* Main Image */}
      <div style={styles.mainImage}>
        <img
          src={images[selectedIndex]}
          alt={`${carName} ${selectedIndex + 1}`}
          style={styles.image}
        />
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div style={styles.thumbnails}>
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${carName} thumbnail ${index + 1}`}
              style={{
                ...styles.thumbnail,
                border:
                  selectedIndex === index
                    ? "3px solid #667eea"
                    : "3px solid transparent",
              }}
              onClick={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "32px",
  },
  mainImage: {
    width: "100%",
    height: "400px",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "16px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  thumbnails: {
    display: "flex",
    gap: "12px",
    overflowX: "auto",
  },
  thumbnail: {
    width: "100px",
    height: "80px",
    borderRadius: "8px",
    objectFit: "cover",
    cursor: "pointer",
    transition: "border 0.2s",
  },
};

export default ImageGallery;
