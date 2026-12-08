import lightbulbImg from '../../assets/LightBulb.png';

export default function Landing() {
  return (
    <div className="landing">
      <div className="beam" />
      <img src={lightbulbImg} alt="Lightbulb" className="bulb" />

      <div className="login">
        <h1>SIDE QUEST</h1>
        <input placeholder="Enter your id-number" />
        <input type="password" placeholder="Enter your password" />
        <button className="btn">That’s me</button>
      </div>
    </div>
  )
}