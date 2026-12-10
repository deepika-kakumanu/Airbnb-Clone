
import { Link } from "react-router-dom";

function ListingCard({ listing }) {
    const imageUrl = listing.images?.[0];

    return (
        <article className="listing-card">
            <Link
                to={`/listing/${listing._id}`}
                className="listing-card-link"
            >
                <div className="listing-image-wrapper">

                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={listing.title}
                            className="listing-card-image"
                            loading="lazy"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                                e.currentTarget.nextElementSibling.style.display = "flex";
                            }}
                        />
                    ) : null}

                    <div
                        className="listing-image-fallback"
                        style={{ display: imageUrl ? "none" : "flex" }}
                    >
                        Image unavailable
                    </div>

                    <div className="listing-image-overlay"></div>

                    {/* Category - top left */}
                    <span className="listing-category-float">
                        {listing.category || "Property"}
                    </span>

                    {/* Location and Price - bottom */}
                    <div className="listing-card-info">

                        <div className="listing-location-float">
                            <span>📍</span>
                            <span>{listing.location}</span>
                        </div>

                        <div className="listing-price-float">
                            ₹{Number(listing.price).toLocaleString("en-IN")}
                            <small> / night</small>
                        </div>

                    </div>
                </div>

                {/* Property details below image */}
                <div className="listing-card-content">
                    <h3>{listing.title}</h3>
                    <p>{listing.description}</p>
                </div>
            </Link>
        </article>
    );
}

export default ListingCard;
