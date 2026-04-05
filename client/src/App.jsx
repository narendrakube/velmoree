import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Admin from './pages/Admin';
import Orders from './pages/Orders';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const pageTransition = (PageComponent) => {
  return (
    <motion.div
      initial="initial"
      animate="enter"
      exit="exit"
      variants={pageVariants}
    >
      <PageComponent />
    </motion.div>
  );
};

function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      <div className="app">
        <Navbar />
        <main>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={pageTransition(Home)} />
              <Route path="/products" element={pageTransition(Products)} />
              <Route path="/about" element={pageTransition(About)} />
              <Route path="/contact" element={pageTransition(Contact)} />
              <Route path="/signin" element={pageTransition(SignIn)} />
              <Route path="/signup" element={pageTransition(SignUp)} />
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/admin" element={pageTransition(Admin)} />
              </Route>
              <Route element={<ProtectedRoute />}>
                <Route path="/orders" element={pageTransition(Orders)} />
              </Route>
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
