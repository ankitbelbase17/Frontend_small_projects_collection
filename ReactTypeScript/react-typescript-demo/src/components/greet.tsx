import React from 'react'

type Greet = {
  name:string
}

export const Greet =(props:Greet) =>{
  return(
    <div>
      <h1>Hy {props.name} , and  now you are learning Typescript...</h1>
    </div>
  )
}