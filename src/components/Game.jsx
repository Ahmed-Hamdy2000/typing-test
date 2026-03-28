import Stats from '../components/Stats.jsx';
import Controls from '../components/Controls.jsx';
import TextTest from '../components/TextTest.jsx';


const Game = () => {
  return (
    <>
        <div className='stats-controls-container'>
            <Stats />
            <Controls />
          </div>

          <TextTest />
    </>
    
  )
}

export default Game