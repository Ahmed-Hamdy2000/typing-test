import { useStats } from "../context/statsContext";

const Stats = () => {

    const {Accuracy,correctChars,userInput,timeLeft,wpm,isPassage,isTimed} = useStats();

  return (

    <>
         <div className="stats-container">
            <div>
                <div>WPM: <span id="stats-wpm">{wpm}</span></div>
            </div>

            <div>
                <div id="stats-accuracy">Accuracy: <span id={Accuracy==100 || userInput.length == 0 ? 'perfect-accuracy' : 'imperfect-accuracy'} >{Accuracy}%</span></div>
            </div>

            {isTimed && <div>
                <div>
                    Time: <span id="stats-time">{timeLeft}s</span>
                </div>
            </div>}

        </div>
    </>
  )
}

export default Stats