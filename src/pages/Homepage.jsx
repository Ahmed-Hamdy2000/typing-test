import Header from '../components/Header.jsx';
import { useStats } from '../context/statsContext.jsx';
import Game from '../components/Game.jsx';
import TextComplete from '../components/TextComplete.jsx';
import NewHighScore from '../components/NewHighScore.jsx';
import BaselineCompleted from '../components/BaselineCompleted.jsx';

const Homepage = () => {
    const {wpmHistory,wpm,isDone,setIsDone,highScore,newHighScore} = useStats();

  return (
        <div className='page-container'>
        
            <Header />

            {
            !isDone ? (<Game />) : wpmHistory.length < 2 ? (<BaselineCompleted />) : newHighScore && wpmHistory.length > 2 ? <NewHighScore /> : (<TextComplete />)
            }
            
          
        </div>   
        
  )
}

export default Homepage