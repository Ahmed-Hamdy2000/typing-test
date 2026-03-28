import { createContext,useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import typeData from '../data/data.json'

// Creating the station
export const StatsContext = createContext();

// Creating the tower
export const StatProvider = ({children}) => {
    const [userInput,setUserInput] = useState('')
    const [num, setNum] = useState(Math.floor(Math.random() * 10));
    const easyText = typeData.easy[num].text.split('');
    const medText = typeData.medium[num].text.split('');
    const hardText = typeData.hard[num].text.split('');

    const [newHighScore,setNewHighScore] = useState(false);

    const [isPassage,setIsPassage] = useState(false);
    const [isTimed,setIsTimed] = useState(true);

    const [isEasy,setIsEasy] = useState(false);
    const [isMedium,setIsMedium] = useState(true);
    const [isHard,setIsHard] = useState(false);

    const [isDone,setIsDone] = useState(false);


    const generateRandom = () => {
        // Math.random() gives 0 to <1.
        // Multiplying by 10 and rounding down gives 0-9.
        const newNum = Math.floor(Math.random() * 10);
        setNum(newNum);
    };
    
    let text= ''


    if (isEasy){
        text = easyText;
    };

    if(isMedium){
        text = medText;
    };

    if(isHard){
        text = hardText;
    };



    const [timeLeft, setTimeLeft] = useState(60); // 60 second countdown
    const [isStarted, setIsStarted] = useState(false);

    const correctChars = userInput.split('').filter((char,i) => char === text[i]).length;

    const timePassed = 60 - timeLeft;
    const wpm = timePassed > 0 ? ((correctChars / 5) / (timePassed / 60)).toFixed(0) : 0;
    
    let wpmHistory = JSON.parse(localStorage.getItem('wpmHistory')) || [];
    const [highScore,setHighScore] = useState(Math.max(...wpmHistory));


    const handleType = (e) => {
    if (!isStarted && e.target.value.length === 1 ) {
        setIsStarted(true);
    }
    
    // Only allow typing if time isn't up
    if (timeLeft > 0 && userInput.length !== text.length) {
        setUserInput(e.target.value);

    }

    if (userInput.length+1 == text.length){
        setIsStarted(false);
        setIsDone(true);
        wpmHistory.push(wpm);
        localStorage.setItem('wpmHistory',JSON.stringify(wpmHistory));

        if  (wpm > highScore){
            setHighScore(Math.max(...wpmHistory));
            setNewHighScore(true)
        }else{
            setNewHighScore(false)
        }

        console.log(highScore);

        
    }

    
    };

    const handlePassagedType = (e) =>{
        if (!isStarted && e.target.value.length === 1) {
        setIsStarted(true);
    }
            setUserInput(e.target.value);
    }

    const handleRestart = ()=>{
        setIsStarted(false);
        setTimeLeft(60);
        setUserInput('');
        setIsDone(false);
    }
        const Accuracy = userInput.length > 0 ? ((correctChars / userInput.length) * 100).toFixed(0) : 0


    return (
        <StatsContext.Provider value={{newHighScore,wpmHistory,highScore,Accuracy,isDone,setIsDone,text,isHard,setIsHard,isMedium,setIsMedium,isEasy,setIsEasy,num,setNum,generateRandom,userInput,setUserInput,timeLeft,setTimeLeft,isStarted,setIsStarted,correctChars,timePassed,wpm,handleType,handleRestart,isPassage,setIsPassage,isTimed,setIsTimed,handlePassagedType}}>
            {children}
        </StatsContext.Provider>
    )
  
}

// creating the radio
export const useStats = ()=>useContext(StatsContext);