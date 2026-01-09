import React from "react";
import {useSelector} from "react-redux"
import {getItemsSelector} from "../redux/slice/Counterslice"

const Counter = () =>{
  const count = useSelector(getItemsSelector)
return(
  <div>
    <h2>
      {count}
    </h2>
  </div>
)

}
export default Counter;