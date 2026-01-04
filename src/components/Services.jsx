const services = [
  {
    title: "Cybersecurity",
    desc: "Protecting systems and networks from cyber threats and vulnerabilities.",
  },
  {
    title: "Web Development",
    desc: "Front-end, Back-end and Full-stack web application development.",
  },
  {
    title: "IT Support",
    desc: "User support, system maintenance, network support, and troubleshooting.",
  },
  {
    title: "AI & Data Solutions",
    desc: "AI Engineering, Data Analysis, and Data Science solutions.",
  },
];

export default function Services() {
  return (
    <section id="services">
      <h2>Our Services</h2>

      <div className="cards">
        {services.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
