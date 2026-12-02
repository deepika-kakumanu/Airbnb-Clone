
import Navbar from "../components/Navbar";

function Home() {
    return (
        <div>
            <Navbar />

            <section className="hero">
                <h1>Find your next stay</h1>
                <p>Discover comfortable places around the world.</p>
            </section>

            <section className="listings">
                <h2>Explore Properties</h2>
                <p>Properties will appear here.</p>
            </section>
        </div>
    );
}

export default Home;
