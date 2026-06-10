import "./index.css"
import{BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Web from "./Web"
import Room from "./Room"
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Web/>}/>
        <Route path="/room/:id" element={<Room/>}/>
        
      </Routes>
    </Router>
  )
}

export default App
