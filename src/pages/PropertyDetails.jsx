import { useParams, Link } from "react-router-dom";
import properties from "../data/properties";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <>
        <Navbar />
        <h1
          style={{
            textAlign: "center",
            marginTop: "120px",
          }}
        >
          Property Not Found
        </h1>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1100px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <img
          src={property.image}
          alt={property.name}
          style={{
            width: "100%",
            borderRadius: "15px",
          }}
        />

        <h1>{property.name}</h1>

        <h2 style={{ color: "#2563eb" }}>
          {property.price}
        </h2>

        <p>
          <b>Location:</b> {property.location}
        </p>

        <p>
          <b>Property Type:</b> {property.type}
        </p>

        <p>
          <b>Bedrooms:</b> {property.bedrooms}
        </p>

        <p>
          <b>Bathrooms:</b> {property.bathrooms}
        </p>

        <p>
          <b>Area:</b> {property.area}
        </p>

        <h3>Description</h3>

        <p>
          This is a premium property located in one of the
          best residential areas with modern architecture,
          spacious rooms, excellent ventilation and premium
          amenities suitable for families and investors.
        </p>

        <Link to="/">
          <button
            style={{
              marginTop: "25px",
              padding: "14px 30px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
            }}
          >
            ← Back to Home
          </button>
        </Link>
      </div>

      <Footer />
    </>
  );
}

export default PropertyDetails;