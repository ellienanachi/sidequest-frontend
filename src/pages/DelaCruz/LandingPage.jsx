import lightbulbImg from '../../assets/LightBulb.png';

export default function Landing() {

    const handleLogin = (e) => {
        e.preventDefault();
        window.location.hash = "#/home";
    }

  return (
    <div className="landing">
      <div className="beam" />
      <img src={lightbulbImg} alt="Lightbulb" className="bulb" />

      <form className="login" onSubmit={handleLogin}>
        <h1>SIDE QUEST</h1>
        <input placeholder="Enter your id-number" />
        <input type="password" placeholder="Enter your password" />
        <button className="btn">That’s me</button>
      </form>
    </div>
  )
}