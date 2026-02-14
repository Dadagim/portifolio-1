import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Sponsors from "./components/Sponsors.jsx";
import Features from "./components/Features.jsx";
import Ai from "./components/Ai.jsx";
import Products from "./components/Products.jsx";
import Tracking from "./components/Tracking.jsx";

const App = () => {
    return (
        <main className=" w-screen px-10 md:px-20 lg:px-30 overflow-x-hidden col-center">
            <Navbar />
            <Hero />
            <Sponsors />
            <Features />
            <Ai />
            <Products />
            <Tracking />
        </main>
    )
}

export default App