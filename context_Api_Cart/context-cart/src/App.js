
import './App.css';
import Item from "./components/Item"
import Cart from './components/Cart';


function App() {
  return (
    <div className="App">
      <div className="items-app-container">
      <Item name="Oppo-enco-earbuds" price= {5500}/>
     <Item name="Realme-5-pro" price={5800}/>
     <Item name="Oneplus-Buds-5" price={6000}/>
     <Item name="SonyBuds" price={6500}/>
      </div>
         <Cart/>
    </div>
  );
}

export default App;
