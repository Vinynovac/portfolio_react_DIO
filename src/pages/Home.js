import Header from '../components/header';
import './Home.css';

const Home = ({ onGoToSkills }) => {
  return (
    <div className="home-container">
      <Header />
      <div className="links">
        <a href="https://linkedin.com/in/viniciusncoimbra" target="_blank" rel="noopener noreferrer">
          <button className="link-btn linkedin">LinkedIn</button>
        </a>
        <a href="https://github.com/Vinynovac" target="_blank" rel="noopener noreferrer">
          <button className="link-btn github">GitHub</button>
        </a>
        <a href="https://wa.me/5538991263704" target="_blank" rel="noopener noreferrer">
          <button className="link-btn whatsapp">WhatsApp</button>
        </a>
        <button className="link-btn skills" onClick={onGoToSkills}>
          Minhas Skills
        </button>
      </div>
    </div>
  );
};

export default Home;
