import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

function App() {
  return (
    <div style={{ background: "#04040a", minHeight: "100vh", position: "relative" }}>
      <Cursor />
      <Navbar />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <About />
      </main>
    </div>
  );
}

export default App;