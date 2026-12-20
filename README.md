# Airbnb Clone – Stay Booking Platform

**Developer:** Deepika Kakumanu  
**Project Type:** Full Stack Web Application  
**Domain:** Web Development  
**Repository:** [Airbnb-Clone](https://github.com/deepika-kakumanu/Airbnb-Clone)

---

## 1. Project Introduction

The Airbnb Clone is a full-stack accommodation booking application developed to provide a convenient platform for discovering and managing rental properties.

Users can explore property listings, view detailed information, select their preferred dates, and manage their bookings. The application also provides host-specific functionality, allowing property owners to publish and maintain their listings.

This project brings together a responsive React interface, RESTful backend services, database management, and secure user authentication to demonstrate the development of a complete web application.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Leaflet and React Leaflet

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB Atlas

## 3. Application Features

### User Management
- New user registration.
- Existing user login.
- Password hashing for secure storage.
- JWT-based authentication.
- Protected routes for authenticated users.

### Property Management
- Browse available properties.
- View individual property information.
- Create property listings.
- Update existing listings.
- Remove listings.
- Host dashboard for managing properties.

### Booking Management
- Select check-in and check-out dates.
- Check property availability.
- Prevent overlapping reservations.
- View personal booking history.
- Calculate booking prices.

### Maps and Reviews
- Display property locations using interactive maps.
- View customer reviews for properties.
- Submit reviews for eligible completed stays.
- Display property ratings and feedback.

## 4. Project Directory Structure

The project is organized into two main applications:

```text
Airbnb-Clone/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── bookingController.js
│   │   │   ├── listingController.js
│   │   │   ├── reviewController.js
│   │   │   └── userController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── Booking.js
│   │   │   ├── db.js
│   │   │   ├── Listing.js
│   │   │   ├── Review.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── bookingRoutes.js
│   │   │   ├── listingRoutes.js
│   │   │   ├── reviewRoutes.js
│   │   │   └── userRoutes.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ListingCard.jsx
│   │   │   ├── ListingReviews.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PropertyMap.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── HostDashboard.jsx
│   │   │   ├── ListingDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── Register.jsx
│   │   │   └── WriteReview.jsx
│   │   │
│   │   ├── services/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 5. Installation and Setup

Follow these instructions to run the application locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/deepika-kakumanu/Airbnb-Clone.git
cd Airbnb-Clone
```

### Step 2: Configure the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Start the backend server using the available package script:

```bash
npm start
```

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```
## 6. API Overview

The backend exposes REST API endpoints under the `/api` base path.

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/users/register` | No | Register a new user |
| POST | `/api/users/login` | No | Authenticate a user |
| GET | `/api/listings/` | No | Retrieve all property listings |
| GET | `/api/listings/my-listings` | Host | Retrieve listings belonging to the logged-in host |
| GET | `/api/listings/:id` | No | Retrieve property details by ID |
| POST | `/api/listings/` | Host | Create a new property listing |
| PUT | `/api/listings/:id` | Host | Update an existing listing |
| DELETE | `/api/listings/:id` | Host | Delete a property listing |
| GET | `/api/bookings/availability` | No | Check property booking availability |
| POST | `/api/bookings/` | Guest | Create a booking |
| GET | `/api/bookings/my-bookings` | Guest | Retrieve bookings of the logged-in guest |
| GET | `/api/reviews/listing/:listingId` | No | Retrieve reviews for a property |
| POST | `/api/reviews/` | Guest | Submit a property review |

**Note:** Protected endpoints require a valid authentication token. Access also depends on the user's role and the relevant authorization rules.

## 7. Security and Validation

The application includes several backend security mechanisms:

- Passwords are hashed before being stored.
- JWT tokens are used to authenticate users.
- Authentication middleware protects restricted routes.
- Role-based middleware controls host-specific operations.
- Listing ownership is checked before authorized modifications.
- Booking availability is validated to prevent overlapping reservations.
- Environment variables are used for sensitive configuration.

## 8. Testing

The application can be tested through the following workflows:

- User registration and login.
- Property listing retrieval and creation.
- Listing update and deletion.
- Authentication and authorization checks.
- Booking date and availability validation.
- Viewing personal bookings.
- Property map display.
- Review submission and retrieval.

API endpoints can be tested using Postman, while the frontend workflows can be checked through the browser.

## 9. Current Scope and Future Improvements

The project focuses on property discovery, host listing management, booking operations, maps, and reviews.

Potential future improvements include:

- Advanced property search and filtering.
- Improved mobile responsiveness.
- Email notifications for booking updates.
- Better image upload and storage management.
- Additional automated backend and frontend tests.
- Production deployment and performance optimization.

## 10. Project Information

**Project Name:** Airbnb Clone – Stay Booking Platform  
**Developer:** Deepika Kakumanu  
**GitHub:** [deepika-kakumanu](https://github.com/deepika-kakumanu)

---

*Developed as a Full Stack Web Development project.*
