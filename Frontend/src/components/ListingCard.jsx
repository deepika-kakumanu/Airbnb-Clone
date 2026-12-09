
import { useState } from "react";
import { Link } from "react-router-dom";

function ListingCard({ listing }) {
    const [imageError, setImageError] = useState(false);

    const imageUrl = listing.images?.[0];

    return (
        <article className="listing-card">

            <Link
                to={`/listing/${listing._id}`}
                className="listing-card-link"
            >

                <div className="listing-image-wrapper">

                    {imageUrl && !imageError ? (
                        <img
                            src={imageUrl}
                            alt={listing.title}
                            className="listing-card-image"
                            loading="lazy"
                            onError={() => {
                                console.error(
                                    "Property image failed:",
                                    imageUrl
                                );
                                setImageError(true);
                            }}
                        />
                    ) : (
                        <div className="listing-image-fallback">
                            <span>Image unavailable</span>
                        </div>
                    )}

                    <div className="listing-image-overlay"></div>

                    <span className="listing-category-float">
                        {listing.category}
                    </span>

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

                <div className="listing-card-content">

                    <h3>{listing.title}</h3>

                    <p>{listing.description}</p>

                </div>

<div className="listing-card">
    <Link to={`/listing/${listing._id}`} className="listing-card-link">

        <div className="listing-image-wrapper">

            <img
                src={listing.images?.[0] || "/placeholder.jpg"}
                alt={listing.title}
                className="listing-card-image"
            />

            <div className="listing-image-overlay"></div>

            <span className="listing-category-float">
                {listing.category}
            </span>

            <div className="listing-card-info">
                <div className="listing-location-float">
                    <span>📍</span>
                    {listing.location}
                </div>

                <div className="listing-price-float">
                    ₹{Number(listing.price).toLocaleString("en-IN")}
                    <small> / night</small>
                </div>
            </div>

        </div>

        <div className="listing-card-content">
            <h3>{listing.title}</h3>
            <p>{listing.description}</p>
        </div>

    </Link>
</div>


            </Link>

        </article>
    );
}

export default ListingCard;
