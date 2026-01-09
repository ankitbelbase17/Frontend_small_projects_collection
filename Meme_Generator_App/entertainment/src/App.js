import {Route , Routes} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Homepage from "./pages/Home";
import Editpage from "./pages/Edit";

function App() {
  return (
    <div className="App ">
      <h2 className="mx-3 mt-3">Generate Your Memes</h2>
      <Routes>
        <Route path="/" element ={<Homepage/>} />
        <Route path="/edit" element={<Editpage/>} />
      </Routes>
    
    </div>
  );
}

export default App;
