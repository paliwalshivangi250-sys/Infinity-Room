import { motion } from "framer-motion";
import { useState } from "react";

export default function Rooms() {
  const [thought, setThought] = useState("");

  const fadeUp = {
    initial: { opacity: 0, y: 50, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 1 },
    viewport: { once: true, amount: 0.3 }
  };

  return (
    <div className="scroll-container">

      {/* 🌌 INTRO */}
      <section className="snap-section" style={styles.intro}>
        <div style={styles.overlayDark} />
        <div style={styles.introContent}>
          <p style={styles.kicker}>INFINITY ROOM</p>
          <h1 style={styles.introTitle}>Step Inside Yourself</h1>
          <p style={styles.introDesc}>
            This is a journey through thoughts, memories, and emotions.
          </p>
        </div>
      </section>

      {/* 🌟 ROOM 1 TEXT */}
      <section style={styles.textSection}>
        <p style={styles.label}>01 / 05</p>
        <h1 style={styles.heading}>The Cosmos Within</h1>
        <p style={styles.desc}>
          3,500 fiber optic strands pulse with collective heartbeat.
        </p>
      </section>

      {/* 🎥 ROOM 1 VIDEO */}
      <section style={styles.mediaSection}>
        <video autoPlay loop muted playsInline style={styles.video}>
          <source src="/videos/Room1.mp4" type="video/mp4" />
        </video>
      </section>

      {/* 🌙 ROOM 2 TEXT */}
      <section style={styles.textSection}>
        <p style={styles.label}>02 / 05</p>
        <h1 style={styles.heading}>Pile of Thoughts</h1>
        <p style={styles.desc}>Where thoughts spill quietly.</p>
      </section>

      {/* 🌙 ROOM 2 INTERACTIVE IMAGE */}
      <section style={styles.imageSection}>
        <div
          style={{
            ...styles.imageFrame,
            backgroundImage: "url('/images/Room2.jpeg')"
          }}
        >
          <div style={styles.overlaySoft} />

          <div style={styles.centerContent}>
            <textarea
              value={thought}
              onChange={(e) => setThought(e.target.value)}
              placeholder="Write your heart out..."
              style={styles.textarea}
            />

            <button
              onClick={() => {
                alert("Released 🌙");
                setThought("");
              }}
              style={styles.button}
            >
              Release
            </button>
          </div>
        </div>
      </section>

      {/* 🌿 ROOM 3 */}
      <section style={styles.textSection}>
        <p style={styles.label}>03 / 05</p>
        <h1 style={styles.heading}>Memory Drift</h1>
        <p style={styles.desc}>Memories float endlessly.</p>
      </section>

      <section style={styles.imageSection}>
        <div
          style={{
            ...styles.imageFrame,
            backgroundImage: "url('/images/Room3.png')"
          }}
        >
          <div style={styles.overlaySoft} />
        </div>
      </section>

      {/* 🌪 ROOM 4 */}
      <section style={styles.textSection}>
        <p style={styles.label}>04 / 05</p>
        <h1 style={styles.heading}>Emotional Static</h1>
        <p style={styles.desc}>Too loud inside silence.</p>
      </section>

      <section style={styles.imageSection}>
        <div
          style={{
            ...styles.imageFrame,
            backgroundImage: "url('/images/Room4.jpeg')"
          }}
        >
          <div style={styles.overlaySoft} />
        </div>
      </section>

      {/* 🌙 ROOM 5 */}
      <section style={styles.textSection}>
        <p style={styles.label}>05 / 05</p>
        <h1 style={styles.heading}>Quiet Exit</h1>
        <p style={styles.desc}>You are still here.</p>
      </section>

      <section style={styles.imageSection}>
        <div
          style={{
            ...styles.imageFrame,
            backgroundImage: "url('/images/Room5.jpeg')"
          }}
        >
          <div style={styles.overlaySoft} />
        </div>
      </section>

    </div>
  );
}
const styles = {

  /* 🌌 INTRO */
  intro: {
    height: "100vh",
    position: "relative",
    backgroundImage: "url('/images/INTRO.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
  },

  introContent: {
    position: "relative",
    zIndex: 2,
    color: "white"
  },

  introTitle: {
    fontSize: "3rem",
    margin: "10px 0"
  },

  introDesc: {
    opacity: 0.8,
    maxWidth: "500px"
  },

  kicker: {
    letterSpacing: "3px",
    opacity: 0.6
  },

  overlayDark: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.5)"
  },

  /* 🧠 TEXT */
  textSection: {
    padding: "60px 20px",
    textAlign: "center",
    background: "#0a0a0a",
    color: "white"
  },

  label: {
    opacity: 0.6,
    fontSize: "12px",
    letterSpacing: "2px"
  },

  heading: {
    fontSize: "2rem",
    margin: "10px 0"
  },

  desc: {
    opacity: 0.75,
    fontSize: "14px"
  },

  /* 🎬 VIDEO */
  mediaSection: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#000"
  },

  video: {
    width: "80%",
    maxWidth: "900px",
    height: "70vh",
    objectFit: "cover",
    borderRadius: "16px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
  },

  /* 🖼 IMAGE FRAME (FIXED — NO STRETCH) */
  imageSection: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#000"
  },

  imageFrame: {
    width: "80%",
    height: "70vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "18px",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.7)"
  },

  overlaySoft: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.35)"
  },

  /* 🧩 ROOM 2 CONTENT */
  centerContent: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2
  },

  textarea: {
    width: "60%",
    maxWidth: "500px",
    height: "120px",
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(0,0,0,0.4)",
    color: "white"
  },

  button: {
    marginTop: "10px",
    padding: "8px 20px",
    background: "#E05B3A",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  }
};