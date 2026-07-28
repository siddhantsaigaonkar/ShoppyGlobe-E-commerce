import { Link, useRouteError } from "react-router-dom";

export default function NotFound() {
  const err = useRouteError();
  console.log(err)
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "100px",
          margin: "0",
          color: "#fb4b02",
        }}
      >
        {err.status}
        
      </h1>

      <h2 style={{ margin: "10px 0" }}>{err.statusText }</h2>

      <p
        style={{
          maxWidth: "500px",
          color: "#666",
          marginBottom: "25px",
        }}
      >
       {err.data}
      </p>

      <Link
        to="/"
        style={{
          textDecoration: "none",
          backgroundColor: "#5aa208",
          color: "#fff",
          padding: "12px 24px",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        ← Back to Home
      </Link>
    </div>
  );
}
