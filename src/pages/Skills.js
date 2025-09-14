import './Skills.css';

const Skills = ({ onBack }) => {
  const skills = [
    { name: 'HTML', level: 5 },
    { name: 'CSS', level: 5 },
    { name: 'JavaScript', level: 5 },
    { name: 'React', level: 2 },
    { name: 'Node.js', level: 1 },
  ];

  return (
    <div className="skills-screen">
      <h2>Minhas Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill" key={index}>
            <span className="skill-name">{skill.name}</span>
            <div className="skill-stars">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={i < skill.level ? 'fas fa-star' : 'far fa-star'}
                ></i>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="back-btn" onClick={onBack}>
        Voltar para o Início
      </button>
    </div>
  );
};

export default Skills;
