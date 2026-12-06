
import { Link } from "react-router-dom";

function ListingCard({ listing }) {
    return (
        <Link
            to={`/listing/${listing._id}`}
            className="listing-card"
        >
            <div className="listing-image-placeholder">
                <span className="category-badge">
                    {listing.category}
                </span>

                <span className="image-icon">⌂</span>
            </div>

            <div className="listing-info">
                <div className="listing-title-row">
                    <h3>{listing.title}</h3>
                    <span className="rating">★ New</span>
                </div>

                <p className="listing-location">
                    {listing.location}
                </p>

                <p className="listing-description">
                    {listing.description}
                </p>

                <p className="listing-price">
                    ₹{listing.price.toLocaleString("en-IN")}
                    <span> / night</span>
                </p>
            </div>
        </Link>
    );
}

export default ListingCard;
