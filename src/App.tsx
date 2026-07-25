import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

// Reusable Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/AnimatedBackground";
import Loader from "./components/Loader";
import ClickSpark from "./components/ClickSpark";

// Page Views
import Home from "./pages/Home";
import March14 from "./pages/March14";
import CorporateWalk from "./pages/CorporateWalk";
import Concert14 from "./pages/Concert14";
import March15 from "./pages/March15";
import BattleOfBands from "./pages/BattleOfBands";
import VarietyShow from "./pages/VarietyShow";
import ChoreoWar from "./pages/ChoreoWar";
import DroneShow from "./pages/DroneShow";
import Concert15 from "./pages/Concert15";

// Scroll To Top helper to make route changes clean and fluid
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" as ScrollBehavior, // TypeScript safe override for instant snaps
    });
  }, [pathname]);

  return null;
}

// Inner router wrapper to hold route transitions cleanly
function AppRoutes() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen relative z-10">
      {/* Scroll Restorer */}
      <ScrollToTop />

      {/* Floating Top Navigation */}
      <Navbar />

      {/* Primary Page Layout Routing */}
      <main className="flex-grow w-full">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            {/* Landing Hub */}
            <Route path="/" element={<Home />} />

            {/* Day 01 (March 14) routes */}
            <Route path="/march14" element={<March14 />} />
            <Route path="/march14/corporate-walk" element={<CorporateWalk />} />
            <Route path="/march14/concert" element={<Concert14 />} />

            {/* Day 02 (March 15) routes */}
            <Route path="/march15" element={<March15 />} />
            <Route path="/march15/battle-of-bands" element={<BattleOfBands />} />
            <Route path="/march15/variety-show" element={<VarietyShow />} />
            <Route path="/march15/choreo-war" element={<ChoreoWar />} />
            <Route path="/march15/drone-show" element={<DroneShow />} />
            <Route path="/march15/concert" element={<Concert15 />} />

            {/* Fallback route back to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Branding footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="font-sans antialiased text-[#f5f5f7] bg-[#050505]">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div key="site-loader">
            <Loader onComplete={() => setIsLoading(false)} />
          </div>
        ) : (
          <motion.div
            key="site-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen"
          >
            <BrowserRouter>
              <ClickSpark
                sparkColor="#22d3ee"
                sparkSize={12}
                sparkRadius={20}
                sparkCount={10}
                duration={450}
              >
                {/* Premium Background Atmosphere */}
                <AnimatedBackground />

                {/* All Inner Routes & Controls */}
                <AppRoutes />
              </ClickSpark>
            </BrowserRouter>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
