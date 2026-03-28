import React from 'react'
import { useStats } from '../context/statsContext'

const Controls = () => {

  const {handleRestart,isHard,setIsHard,isEasy,setIsEasy,isMedium,setIsMedium,num,setNum,generateRandom,timeLeft, setTimeLeft,userInput,setUserInput,isPassage,setIsPassage,isTimed,setIsTimed} = useStats();

  const handleTimedClick = ()=>{

    if (!isTimed){
      setIsTimed(true);
      setIsPassage(false);
      setUserInput('');
      setTimeLeft(60);
    }


  }

  const handlePassageClick = ()=>{
    if (!isPassage){
    setIsTimed(false);
    setIsPassage(true);
    setUserInput('')
    }
  }
  
  const handleEasyClick = () => {
    if(!isEasy){
      generateRandom();
      setIsEasy(true);
      setIsMedium(false);
      setIsHard(false);
      handleRestart();

      
    }


  };
  const handleMediumClick = () => {
    if(!isMedium){
      generateRandom();
      setIsMedium(true);
      setIsEasy(false);
      setIsHard(false);
      handleRestart();

    }

  };
  const handleHardClick = () => {
    if(!isHard){
      generateRandom();
      setIsHard(true);
      setIsMedium(false);
      setIsEasy(false);
      handleRestart();
    }

  };

  return (
    <div className='controls-container'>

        <div className='difficulty-container'>
            <div id='difficulty-title' >
              Difficulty: 
            </div>
            <div className='difficulty-options-container'>
              <span onClick={handleEasyClick} id={isEasy ? 'easy-hard-button-highlighted' : 'easy-hard-button'}>Easy</span> <span onClick={handleMediumClick} id={isMedium ? 'medium-button-highlighted' : 'medium-button'}>Medium</span> <span onClick={handleHardClick} id={isHard ? 'easy-hard-button-highlighted' : 'easy-hard-button'}>Hard</span>
            </div>
        </div>

        <div className='mode-container'>
            <div>
              Mode:
            </div> 
            
            <div className='timed-passage-container'>
              <span onClick={handleTimedClick} id={isTimed ? 'timed-option-highlighted' : 'timed-option'}>Timed (60s)</span> <span onClick={handlePassageClick} id={isPassage ? 'passage-option-highlighted' : 'passage-option'}>Passage</span>
            </div>
            
        </div>

    </div>
  )
}

export default Controls