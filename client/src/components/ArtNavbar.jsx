import { Link } from "react-router-dom";

export default function ArtNavbar() {
  return (
    <div style={{
      width: "100%",
      padding: "14px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "black",
      color: "white",
      fontSize: "13px",
      letterSpacing: "2px",
      boxSizing: "border-box",
      overflowX: "hidden"
    }}>
      
      {/* LEFT: Navigation */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "18px",
        whiteSpace: "nowrap"
      }}>
        
        <Link to="/featured" style={{ color: "white", textDecoration: "none" }}>
          FEATURED
        </Link>

          <Link to="/featured" style={{ color: "white", textDecoration: "none" }}>
         ART
        </Link>


        <Link to="/all" style={{ color: "white", textDecoration: "none" }}>
          ALL
        </Link>

        <span style={{ opacity: 0.4 }}>|</span>

        <Link to="/rooms" style={{ color: "white", textDecoration: "none" }}>
          ROOMS
        </Link>

      

        <Link to="/fashion" style={{ color: "white", textDecoration: "none" }}>
          FASHION
        </Link>


        <Link to="/concepts" style={{ color: "white", textDecoration: "none" }}>
          CONCEPTS
        </Link>

      </div>

      {/* RIGHT: Controls */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        whiteSpace: "nowrap"
      }}>
        <div style={{ cursor: "pointer" }}>SEARCH</div>
        <div style={{ cursor: "pointer" }}>EN</div>
      </div>

    </div>
  );
}