export default function TopNavbar() {
  return (
    <div style={{
      width: "100%",
      padding: "12px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "black",
      color: "white",
      fontSize: "12px",
      letterSpacing: "2px",
      boxSizing: "border-box",
      overflowX: "hidden"
    }}>
      
      {/* LEFT */}
      <div style={{ color: "#777" }}>
        INFINITY ROOM
      </div>

      {/* RIGHT with spacing */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "40px",   // 👈 THIS is the spacing fix
        whiteSpace: "nowrap"
      }}>
        
        <div style={{ cursor: "pointer" }}>
          BIOGRAPHY
        </div>

        <div style={{ cursor: "pointer" }}>
          CONTACT
        </div>

      </div>

    </div>
  );
}