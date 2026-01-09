import React from "react"

const Icons = (props) =>{
  return(
    
      <span onClick = {props.onClick} className="material-icons">{props.value}</span>
    

  )
}

export default Icons;