import Counter from "./components/Counter"
import './App.css';
import {useDispatch} from "react-redux"
import {decrement,increment} from "./redux/slice/Counterslice"

function App() {
  const dispatch = useDispatch();
  return (
    <div className="App">
     <button onClick ={e => dispatch(increment())}>Increment</button>
     <Counter/>
     <button onClick ={e => dispatch(decrement())}>  Decrement</button>
    </div>
  );
}

export default App;
