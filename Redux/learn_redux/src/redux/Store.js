// import {createStore} from "redux";
// const reducer = (state =0  ,action) =>{
//   switch(action.type){
//     case "INCREMENT": return state + 1;
//     break;
//     case "DECREMENT": return state - 1;
//     break;
//     dafault: return state ;
//   }
// }

// export const Store = createStore(reducer);

import {configureStore} from "@reduxjs/toolkit";
import Countreducer from "./slice/Counterslice"

export const Store = configureStore({
   reducer : {
    counterincdec : Countreducer ,
   }
})
