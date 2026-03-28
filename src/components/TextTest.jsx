import { useState,useEffect } from "react";
import { useStats } from "../context/statsContext";
import Stats from "./Stats";
import { useRef } from "react";

const TextTest = () => {

  const {text,userInput,setUserInput,timeLeft,setTimeLeft,isStarted,setIsStarted,correctChars,timePassed,wpm,handleType,handleRestart,isPassaged,isTimed,handlePassagedType} = useStats();

  

  useEffect(() => {
  let timer;

  if (isStarted && timeLeft > 0) {
    timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
  } else if (timeLeft === 0) {
    setIsStarted(false);
    clearInterval(timer);
  }

  // Cleanup function: This is vital in React!
  return () => clearInterval(timer);
}, [isStarted, timeLeft]);

  const testRef = useRef(null);

  const handleStart = ()=>{
    setIsStarted(true);
    
  }

  useEffect(() => {
  if (isStarted && testRef.current) {
    testRef.current.focus();
  }
}, [isStarted]);
  
  return (
    <>    


    <div className='big-container'>
          
          <div id="start-button">
          {!isStarted && <button onClick={()=>setIsStarted(true)}>Start Typing test</button> }
          {!isStarted && <div>Or click the text and start typing</div>}
          </div>
       
        <div onClick={handleStart} className={isStarted ? 'container-active' : 'container-inactive'}>
          

      
      <div className='sentence'>
          {text.map((letter,index) => {
            let stateClass = '';
            if (index < userInput.length) {
              
              if (userInput[index] === letter){
                stateClass =  "correct";
              } else if (userInput[index] !== letter){
                stateClass =  "incorrect"
              }


            } else if (index === userInput.length){
              stateClass = 'active';
            }
            return (
              <span className='word' key={index}><span className={`char ${stateClass}`}>{letter}</span></span>

            );
            })}
      </div>

        <textarea ref={testRef}  className='type' spellCheck="false" autoFocus value={userInput} onChange={isTimed ? handleType : handlePassagedType}></textarea>
        
        </div>
            
          
        
        {isStarted && <div className="restart-button-container"><button onClick={handleRestart}>Restart test <img src="../icon-restart.svg" alt="restart" /> </button> </div>}
    

    </div>
    </>
  )
}

export default TextTest