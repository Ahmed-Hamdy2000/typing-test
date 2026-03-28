import './App.css'
import TextTest from '../src/components/TextTest.jsx';
import { StatProvider } from './context/statsContext.jsx';
import Stats from './components/Stats.jsx';
import Controls from './components/Controls.jsx';
import Header from './components/Header.jsx';
import Homepage from './pages/Homepage.jsx';

function App() {
  return (
    <>
      <StatProvider>

        <Homepage />

      </StatProvider>
    </>
  )
}

export default App
