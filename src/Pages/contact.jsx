export default function Contact() {
  return (
    <div className="container">
      <h1>Contact Me</h1>
      <form className="card" style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Your Name"
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Your Email"
          style={inputStyle}
        />
        <textarea
          placeholder="Your Message"
          style={{ ...inputStyle, height: "120px" }}
        />
        <button className="btn" style={{ marginTop: "15px" }}>
          Send Message
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "none"
};
