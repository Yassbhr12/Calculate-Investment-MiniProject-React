import { useState } from "react"
import { Inputs } from "./components/Inputs"
import { Result } from "./components/Result"


function App() {


  const [inputData , setInputData] = useState({initialInvestment : 10000 , annualInvestment : 1200 ,expectedReturn : 6 ,duration : 10});

  const isInputValid = inputData.duration>=1;


  function handleChange(event){
      const {name , value} = event.target
      setInputData((prevValue)=>({...prevValue , [name] : +value}));     
  
    }



    console.log(inputData)

  return (
    <>
      <Inputs onChangeInput={handleChange} inputData={inputData}/>
      
      
      {isInputValid ? <Result input={inputData}/> : <p className="center">Please enter a duration greater then zero</p> }
    </>
    
  )
}

export default App
