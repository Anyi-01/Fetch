import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const url="https://randomuser.me/api";
  const [personData, setpersonData]=useState({});
  useEffect(()=>{
    fetch(`${url}`).then((response)=>response.json())
    .then((data)=>{
      setpersonData(data.results[0]);
    })
  console.log(personData);
  },[])

  return (
    <>
      <div className="App">
      {typeof personData.name =="undefined" ? (
        <div>
          <p>loading.......</p>
        </div>
      ):(
        <div>
          <p>Loaded successfully</p>
          <p>Name:{personData.name.first} {personData.name.last}</p>
          <p>Age:{personData.dob.age}</p>
          <p>gender:{personData.gender}</p>
        </div>
      )}
      </div>
    </>
  )
}

export default App
