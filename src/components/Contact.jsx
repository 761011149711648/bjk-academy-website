export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact Us</h2>

      <div className="contact-info">
        <div className="card">
          <h3>Phone</h3>
          <p>
            <a className="link" href="tel:+27707614168">
              +27 70 761 4168
            </a>
          </p>
        </div>

        <div className="card">
          <h3>Email</h3>
          <p>
            <a className="link" href="mailto:Bessiem@eec.edu.za">
              Bessiem@eec.edu.za
            </a>
          </p>
        </div>

        <div className="card">
          <h3>Location</h3>
          <p>
            1703 Madiba Street, Bluegum View
            <br />
            Ekurhuleni, Gauteng
          </p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 28 }}>
        <a
          className="btn"
          href="https://wa.me/27707614168?text=Hi%20BJK%20Academy%2C%20I%20want%20to%20book%20a%20course."
          target="_blank"
          rel="noreferrer"
        >
          Book Today
        </a>
      </div>
    </section>
  );
}
