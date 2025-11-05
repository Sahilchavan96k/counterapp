import React from 'react'
import Display from './Display'

function Data() {
    let name="Sahil";
    let email="Sahil@gmail.com";
  return (
    <div>
      <h1>Data</h1>
      <Display name={name} email={email}/>
      <Display name={"Aniket"} email={"antony@gmail.com"}/>
    </div>
  )
}

export default Data ;
