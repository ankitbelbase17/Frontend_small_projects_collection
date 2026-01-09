import React , {useState} from "react";
import Draggable from "react-draggable";


const Text = () =>{
  const [EditMode , setEditMode] = useState(false);
  const [Value , setValue] = useState("Double Click for Editing")
  return(
    <Draggable>
      {
        EditMode ? <input onDoubleClick ={ e => setEditMode(false)} value ={Value} onChange ={e => setValue(e.target.value)}/> : <h5 onDoubleClick = {e => setEditMode(true)}>{Value}</h5>
      }
    </Draggable>
  );
}

export default Text;