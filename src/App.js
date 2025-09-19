import React, { useState } from "react";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ImageTrail from "./components/ImageTrail";
import FluidGlass from "./components/FluidGlass";

function App() {
  const [key, setKey] = useState(0); // For switching ImageTrail variants if needed

  // Function to switch ImageTrail variant later if you want
  const toggleVariant = () => setKey((prev) => prev + 1);

  return (
    <div className="App relative">
      {/* FluidGlass background for entire app */}
      {/* <div className="fixed inset-0 -z-10 pointer-events-none">
        <FluidGlass
          mode="lens"
          lensProps={{
            scale: 0.25,
            ior: 1.15,
            thickness: 5,
            chromaticAberration: 0.1,
            anisotropy: 0.01,
          }}
          barProps={{}}
          cubeProps={{}}
        />
      </div> */}

      {/* Main content */}
      <Navbar />
      <Hero />

     

      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
       {/* Image Trail Section */}
      <section
        style={{ height: "500px", position: "relative", overflow: "hidden" }}
      >  <h1 className="flex justify-center rounded-full bg-black py-3 text-white ">Click Here U will Get Something: "Animation" </h1>
        <ImageTrail
          key={key}
          items={[
            "https://picsum.photos/id/287/300/300",
            "https://picsum.photos/id/1001/300/300",
            "https://picsum.photos/id/1025/300/300",
            "https://picsum.photos/id/1026/300/300",
            "https://picsum.photos/id/1027/300/300",
            "https://picsum.photos/id/1028/300/300",
            "https://picsum.photos/id/1029/300/300",
            "https://picsum.photos/id/1030/300/300",
          ]}
          variant={1}
        />
      </section>

      <div className="flex justify-center items-center bg-blue-400">
        Here is Documentation Link:  <a href="https://docs.google.com/document/d/1F6f0NgOks8zArrC0SEmdAdRflSmHXHls2pDE5hktdqs/edit?usp=sharing" target="_blank">Visit</a>

      </div>
    </div>
  );
}

export default App;
