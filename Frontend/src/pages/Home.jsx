import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await API.get("/listings");

        setListings(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load properties. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  return (
    <main className="home-page">
      <section className="hero">
        <p className="hero-tag">FIND YOUR NEXT STAY</p>

        <h1>
          Find a place
          <br />
          <span>that feels like home.</span>
        </h1>

        <p>
          Discover unique stays and beautiful places for your next trip.
        </p>
      </section>

      <section className="listings-section">
        <div className="section-heading">
          <div>
            <h2>Explore stays</h2>
            <p>Discover places for your next getaway.</p>
          </div>
        </div>

        {loading && <p>Loading properties...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && listings.length === 0 && (
          <p>No properties available.</p>
        )}

        <div className="listings-grid">
          {listings.map((listing) => (
            <Link
              to={`/listing/${listing._id}`}
              className="listing-card"
              key={listing._id}
            >
              <div className="listing-image">
                <img
                  src={
                    listing.image?.startsWith("http")
                      ? listing.image
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                  }
                  alt={listing.title}
                />
              </div>

              <div className="listing-info">
                <h3>{listing.title}</h3>

                <p>{listing.location}</p>

                <p className="listing-price">
                  ₹{listing.price} <span>/ night</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;