import React, { useState , createRef} from "react";
import {useSearchParams} from "react-router-dom";
import {Button} from "react-bootstrap";
import Text from "../components/Text";
import {exportComponentAsJPEG} from "react-component-export-image"


const Editpage = () =>{
  const [params] = useSearchParams();
  const [count , setCount] = useState(0);
  const memeRef = createRef();
  
  const addText = () =>{
    setCount(count + 1);
  }
  return(
    
    <div >
      <div style={{width:"50%" , border: "1px solid "}}ref={memeRef} className ="meme mt-5 mb-5 mx-3 ">
      <img src={params.get("url")} width="300px"/>
      {
        Array(count).fill(0).map( e => <Text/>)
      }

    </div>
    <Button className="mx-3"onClick={addText} > Add text</Button>
    <Button variant="success" onClick ={e =>exportComponentAsJPEG(memeRef)} > Save Image</Button>
    </div>
  )
}

export default Editpage;