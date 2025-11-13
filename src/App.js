import React from "react";
import {useState} from "react";
import "./style.css";

export default function App() {
  const [inputValue,setInputValue]=useState('');
 
  function handlechange(event){
      setInputValue(event.target.value);
  }
  return (
    <div>
     
    </div>
  );
}
