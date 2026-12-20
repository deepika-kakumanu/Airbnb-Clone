# StayScape – Airbnb Clone (Full Stack)

**Developer:** Deepika Kakumanu  
**Domain:** Full Stack Development  
**Repository:** [Airbnb-Clone](https://github.com/deepika-kakumanu/Airbnb-Clone)  
**Live Website:** [https://stayvelle.onrender.com/](https://stayvelle.onrender.com/)  
**Backend:** [https://airbnb-clone-backend-b8s4.onrender.com](https://airbnb-clone-backend-b8s4.onrender.com)

---

## 1. Overview

StayScape is an Airbnb-inspired full-stack property discovery and booking platform designed to make finding and reserving accommodations easier.

Guests can browse available properties, search based on location, apply filters, check booking availability, reserve properties, and share reviews after their stays. Hosts can use a dedicated dashboard to create, update, and manage their property listings.

The application combines a responsive React frontend with RESTful backend APIs, MongoDB database integration, and secure authentication to deliver a complete accommodation booking experience.

## 2. Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- React DatePicker
- Leaflet
- React Leaflet
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv
- CORS

**Note:** Refer to `frontend/package.json` and `backend/package.json` for the exact dependency versions used in the project.

## 3. Features

### Module 1 – Backend Development

- MongoDB schemas for Users, Listings, Bookings, and Reviews.
- RESTful API development using Express.js.
- Complete property CRUD functionality.
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control for Hosts and Guests.

### Module 2 – Frontend: Property Listings & Search

- Integration with backend REST APIs.
- Responsive property listing interface.
- Location-based property search.
- Property category filtering.
- Minimum and maximum price filters.
- Property price sorting.
- Loading indicators, error handling, and empty states.
- Floating property information displayed over images.

### Module 3 – Booking Management

- Check-in and check-out date selection.
- Property availability verification.
- Booking date validation.
- Booking creation functionality.
- Prevention of overlapping reservations.
- Transaction-based booking operations.

### Module 4 – Maps, Reviews & Host Dashboard

- Interactive property maps using Leaflet and OpenStreetMap.
- Guest review and feedback functionality.
- Average property rating calculation.
- My Bookings page for guests.
- Dedicated Host Dashboard.
- Create, edit, and delete property listings.
- Role-based interfaces for Hosts and Guests.

### Module 5 – Deployment & Application Improvements

- Backend deployment using Render.
- Frontend deployment configuration.
- Production API connectivity verification.
- Production CORS configuration verification.
- Complete end-to-end production testing.
- Final performance and security review.

### Additional UI Features

- Responsive property cards.
- Smooth image hover animations.
- Floating location and price information.
- Terracotta and Ivory color theme.

## 4. Screenshots

Add the application screenshots to a folder named `screenshots` in the project repository.

### Home Page

### Property Details

### Booking Flow

### Host Dashboard

### Reviews

## 5. Getting Started

Follow the steps below to download and run the project on your local machine.

### Prerequisites

Install the following before starting:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/deepika-kakumanu/Airbnb-Clone.git

cd Airbnb-Clone
```

### Step 2: Backend Setup

Navigate to the backend directory and install the required dependencies.

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory with the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Start the backend development server:

```bash
npm run dev
```

### Step 3: Frontend Setup

Open a separate terminal and navigate to the frontend directory.

```bash
cd frontend

npm install

npm run dev
```

The frontend application will generally be available at:

```text
http://localhost:5173
```

The backend server runs at:

```text
http://localhost:5000
```

**API Configuration:**

During local development, configure `frontend/src/services/service.js` to connect to the local backend:

```javascript
baseURL: "http://localhost:5000/api"
```

For the deployed application, use the production backend URL:

```javascript
baseURL: "https://airbnb-clone-backend-b8s4.onrender.com/api"
```

## 6. Environment Variables

The backend uses environment variables to manage its configuration and sensitive credentials.

| Variable | Description |
|---|---|
| PORT | Port number used by the backend server |
| MONGODB_URI | MongoDB database connection string |
| JWT_SECRET | Secret key used for JWT authentication |
| JWT_EXPIRES_IN | Expiration duration of authentication tokens |

**Security:** Never commit `.env` files, database credentials, or secret keys to a public GitHub repository.

## 7. API Reference

All API endpoints are prefixed with `/api`.

| Method | Route | Authentication | Description |
|---|---|---|---|
| POST | `/api/users/register` | No | Register a new user |
| POST | `/api/users/login` | No | User login |
| GET | `/api/listings/` | No | Get all listings |
| GET | `/api/listings/my-listings` | Host | Get listings belonging to logged-in host |
| GET | `/api/listings/:id` | No | Get listing details by ID |
| POST | `/api/listings/` | Host | Create a new listing |
| PUT | `/api/listings/:id` | Host | Update an existing listing |
| DELETE | `/api/listings/:id` | Host | Delete a listing |
| GET | `/api/bookings/availability` | No | Check property booking availability |
| POST | `/api/bookings/` | Guest | Create a booking |
| GET | `/api/bookings/my-bookings` | Guest | Get bookings of logged-in guest |
| GET | `/api/reviews/listing/:listingId` | No | Get reviews for a listing |
| POST | `/api/reviews/` | Guest | Submit a review |

**Authentication:** All protected endpoints require a valid JWT access token in the request header.

```text
Authorization: Bearer <JWT>
```

Access to protected resources is determined by authentication status, user role, and applicable authorization checks.

## 8. Testing

The following application workflows were manually tested during development:

- User registration and login.
- Host and Guest role-based authorization.
- Creating, updating, and deleting property listings.
- Searching properties by location.
- Applying category and price filters.
- Checking booking availability.
- Validating check-in and check-out dates.
- Creating property bookings.
- Preventing overlapping bookings.
- Displaying property locations on interactive maps.
- Submitting and displaying property reviews.

Postman can be used to test backend API endpoints, while frontend functionality can be verified directly through the browser.

Automated testing scripts have not yet been configured.

## 9. Known Limitations

- Production frontend-to-backend API connectivity requires final verification.
- Production CORS settings need to be checked.
- Chrome Safe Browsing previously displayed a warning for an earlier deployment domain.
- Some externally hosted property images may become unavailable over time.
- Sample property coordinates may not represent exact property locations.
- The frontend API URL is currently configured directly in the service file and could be moved to environment-based configuration.

## 10. Deployment

### Backend – Render

The backend application is deployed using Render with the following configuration:

- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `node server.js`

**Backend URL:**

https://airbnb-clone-backend-b8s4.onrender.com

### Frontend – Render Static Site

The frontend is deployed as a Render Static Site.

- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

**Live Website:**

https://stayvelle.onrender.com/

Production deployment should be considered fully verified after checking API connectivity, CORS configuration, authentication, booking functionality, and review operations.

---

**Developed by:** Deepika Kakumanu  
**Project:** StayScape – Airbnb Clone  
**Domain:** Full Stack Web Development
