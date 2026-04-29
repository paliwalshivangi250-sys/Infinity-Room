export default function StorySection({ title, desc, video }) {
  return (
    <section style={{
      height: "100vh",
      position: "relative",
      display: "flex",
      alignItems: "center",
      padding: "0 10%",
      color: "white",
      overflow: "hidden"
    }}>

      {/* VIDEO BACKGROUND (optional) */}
      {video && (
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: -1,
            opacity: 0.5
          }}
        >
          <source src={video} type="video/mp4" />
        </video>
      )}

      {/* TEXT */}
      <div style={{ maxWidth: "600px" }}>
        <h1 style={{ fontSize: "3rem" }}>{title}</h1>
        <p style={{ opacity: 0.7, lineHeight: "1.6" }}>{desc}</p>
      </div>

    </section>
  );
}