import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

// Shared page layout: Navbar + current child route (Outlet) + Footer
function Layout() {
  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-container">
          <p>©  PrepWise. Built with React & AI Engine for College Group Project.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
