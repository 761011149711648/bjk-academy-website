const courses = [
  { title: "Grade E", price: "R799" },
  { title: "Grade D", price: "R799" },
  { title: "Grade C", price: "R899" },
  { title: "Combo E, D & C", price: "R2199" },
  { title: "Grade B", price: "R1150" },
  { title: "Grade A", price: "R1150" },
  { title: "Arm Response", price: "R1500" },
  { title: "Cash In Transit", price: "R1600" },
];

export default function Courses() {
  return (
    <section id="courses" className="pricing">
      <h2>Security Courses</h2>

      <div className="cards">
        {courses.map((c) => (
          <div className="price-card" key={c.title}>
            <h3>{c.title}</h3>
            <div className="price">{c.price}</div>

            {/* Button that scrolls to contact section */}
            <a className="btn" href="#contact">
              Book Today
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
