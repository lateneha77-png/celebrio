import React from "react";

const fallbackPhoto =
  "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80";

const photos = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1464366400600-7168b8af3bc8?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=80"
];

export default function Gallery() {
  return (
    <div style={{ padding: 25, textAlign: "center" }}>
      <h2>Celebration Gallery</h2>
      <p>Explore beautiful moments decorated by Celebrio.</p>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 15
      }}>
        {photos.map((photo, i) => (
          <img
            key={i}
            src={photo}
            alt={`Event decoration ${i + 1}`}
            loading="eager"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackPhoto;
            }}
            style={{
              width: 260,
              height: 210,
              objectFit: "cover",
              borderRadius: 10
            }}
          />
        ))}
      </div>
    </div>
  );
}