export const NotFound = () => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      textAlign: "center",
      fontFamily: "var(--font-mono)",
      padding: "20px",
    }}>
      <h1 style={{
        fontSize: "clamp(46px, 9vw, 96px)",
        fontWeight: "800",
        letterSpacing: "-0.08em",
        margin: "0 0 16px 0",
        color: "var(--text)",
      }}>
        404
      </h1>
      <p style={{
        fontSize: "18px",
        color: "var(--muted)",
        maxWidth: "480px",
        lineHeight: "1.6",
        margin: "0 0 32px 0",
      }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <a
        href="./"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "38px",
          padding: "9px 16px",
          border: "1px solid var(--line-strong)",
          borderRadius: "4px",
          fontSize: "12px",
          fontWeight: "500",
          color: "var(--muted)",
          textDecoration: "none",
          transition: "all 0.15s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "var(--text)";
          e.currentTarget.style.borderColor = "var(--text)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--muted)";
          e.currentTarget.style.borderColor = "var(--line-strong)";
        }}
      >
        Go back home
      </a>
    </div>
  );
};