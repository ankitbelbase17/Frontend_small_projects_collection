import React ,{useState} from 'react'

const Square = (props) =>{

  return(
    <>
    <div class="square-box" onClick = {props.onClick}>
      {props.value}
    </div>
    </>
  )
}

export default Square;