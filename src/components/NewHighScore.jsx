import { useStats } from "../context/statsContext"

const NewHighScore = () => {
    const {handleRestart,wpm,Accuracy,correctChars,text} = useStats();
  return (
    <div>
 <div className="text-complete-component-container">
        
        <div className="complete-img-container">
            <img id="completed-img" src="../icon-new-pb.svg" alt="newHighscore" />
        </div>

        <div className="complete-heading-container">
            <div id="complete-heading-title">High Score Smashed!</div>
            <div id="complete-heading-subtitle">You're getting faster. That was incredible typing.</div>
        </div>
        
        <div className="complete-stats-container">
            <div className="wpm-complete-container">
                <div id="wpm-complete-title">WPM: </div>   
                <div id="wpm-complete-stat">{wpm}</div>

            </div>

            <div className="accuracy-complete-container">
                <div id="accuracy-complete-title">Accuracy: </div>
                <div id="accuracy-complete-stat">{Accuracy}</div>
            </div>

            <div className="characters-complete-container">
                <div id="characters-complete-title">Characters </div>
                <div id="characters-complete-stat">{correctChars}/{text.length - correctChars}</div>
            </div>
        </div>
        
        <div className="go-again-container">
            <span onClick={handleRestart} id="go-again-button">Beat this score</span>
        </div>

        <div className="completed-confetti">
             <div id="red-confetti"><img src="../pattern-star-2.svg" alt="red-confetti"/></div>
             <div id="yellow-confetti"><img src="../pattern-star-1.svg" alt="yellow-confetti"/></div>
        </div>

    </div>
    </div>
  )
}

export default NewHighScore