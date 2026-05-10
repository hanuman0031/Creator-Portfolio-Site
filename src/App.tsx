import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import { motion } from "motion/react";
import { ShoppingBag, Home as HomeIcon } from "lucide-react";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-4 p-2 glass-card rounded-full bg-black/50 backdrop-blur-xl border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <Link to="/" className="relative px-6 py-2 rounded-full overflow-hidden group">
        {location.pathname === "/" && (
          <motion.div layoutId="nav-bg" className="absolute inset-0 bg-neon-blue/20 rounded-full" />
        )}
        <span className={`relative z-10 flex items-center gap-2 font-display font-medium text-sm tracking-wider ${location.pathname === "/" ? "text-neon-blue shadow-[0_0_10px_rgba(0,242,255,0.5)]" : "text-white/60 group-hover:text-white transition-colors"}`}>
          <HomeIcon className="w-4 h-4" />
          HOME
        </span>
      </Link>
      <Link to="/products" className="relative px-6 py-2 rounded-full overflow-hidden group">
        {location.pathname === "/products" && (
          <motion.div layoutId="nav-bg" className="absolute inset-0 bg-neon-purple/20 rounded-full" />
        )}
        <span className={`relative z-10 flex items-center gap-2 font-display font-medium text-sm tracking-wider ${location.pathname === "/products" ? "text-neon-purple shadow-[0_0_10px_rgba(188,19,254,0.5)]" : "text-white/60 group-hover:text-white transition-colors"}`}>
          <ShoppingBag className="w-4 h-4" />
          PRODUCTS
        </span>
      </Link>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen font-sans selection:bg-neon-blue selection:text-black">
        {/* Dark Gradient Background applying to all pages */}
        <div className="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0a0a0a]" />
        
        <Navigation />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </div>
    </Router>
  );
}
