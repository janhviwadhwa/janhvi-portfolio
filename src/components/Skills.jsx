function Skills() {
  return (
    <section id="skills" className="section dark">
      <h2>Skills</h2>
      <div className="skills">
        {["JAVA","SQL","ANDRID STUDIO","HTML","CSS","POWER BI","GIT & GITHUB"].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
