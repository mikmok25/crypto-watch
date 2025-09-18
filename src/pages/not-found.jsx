import React from "react";
import { Link } from "react-router";

function NotFoundPage({currencySymbols}) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404 - Page Not Found</h1>
      <p style={styles.message}>The page you are looking for does not exist.</p>
      <Link to="/" className="link">
        Go back home
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
  },

  title: {
    fontSize: "72px",
    fontWeight: "bold",
    color: "#fff",
    marginBottom: "20px",
  },
  message: {
    fontSize: "24px",
    color: "#666",
  },
  link: {
    marginTop: "10px",
  },
};

export default NotFoundPage;
