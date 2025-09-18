import React from "react";

function Header({ Link }) {
  return (
    <header className="top-nav">
      <Link to="/" className="logo" style={{ textDecoration: "none", color: "#fff", }}>
        <h1 style={{marginBottom: "0" }}>🚀 Crypto Watch</h1>
      </Link>
      <div className="top-nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
    </header>
  );
}

export default Header;
