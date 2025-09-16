import "./App.css"; //this css is applied/defined for App.jsx only. The main.css is applied globally.
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
function App() {
  return (
    <>
      <Navigation />
      <Hero />
    </>
  );
}

export default App;
