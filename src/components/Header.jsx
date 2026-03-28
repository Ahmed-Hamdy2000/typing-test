import { useStats } from "../context/statsContext"

const Header = () => {
  const {highScore} = useStats();

  return (

    <div className="header-container">
        <div className="logo-container">
             <div>
                <img src="logo-large.svg" alt="logo" />
            </div>
        </div>

        <div className="highscore-container">
            <div><img src="../icon-personal-best.svg" alt="cup"/> Personal best: <span id="highscore-wpm">{highScore}</span></div>
        </div>

    </div>
  )
}

export default Header