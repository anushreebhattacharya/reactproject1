import './Background.css';
import video1 from '../../assets/video1.mp4';
import A1 from '../../assets/A1.jpeg';
import A2 from '../../assets/A2.jpg';
import A3 from '../../assets/A3.jpg';

const Background = ({ playStatus, heroCount }) => {
  if (playStatus) {
    return (
      <video className="Background" autoPlay loop muted>
        <source src={video1} type="video/mp4" />
      </video>
    );
  } else if (heroCount === 0) {
    return <img src={A1} className="Background" alt="" />;
  } else if (heroCount === 1) {
    return <img src={A2} className="Background" alt="" />;
  } else if (heroCount === 2) {
    return <img src={A3} className="Background" alt="" />;
  }

  return null;
};

export default Background;
