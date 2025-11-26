import { useState } from "react";

function App(){
  const [num1, setNum1] = useState('0')
  const [num2, setNum2] = useState('0')
  const [result, setResult] = useState('0')
  const [operation, setOp] = useState('+')

  const handleInputChange = (setter) => (e) => {
    setter(e.target.value)
  }

  const compute = () =>{
    const a = parseFloat(num1)
    const b = parseFloat(num2)
    switch(operation){
      case '+':
        setResult(a + b);
        break;
      case '-':
        setResult(a - b);
        break;

      case '*':
        setResult(a * b);
        break;
      case '/':
        if(b == 0) setResult("Cannot divide by zero")
        else setResult(a / b);
   
    }
   

  }
 

  return <div>
    <input
      id = "num1"
      type="number"
      value={num1}
      onChange={handleInputChange(setNum1)}
      />
    <select value={operation} onChange={handleInputChange(setOp)}>
      <option key="add" value="+">+</option>
      <option key="subtract" value="-">-</option>
      <option key="multiply" value="*">*</option>
      <option key="divide" value="/">/</option>
    </select>

    <input
      type="number"
      id = "num2"
      value={num2}
      onChange={handleInputChange(setNum2)}
      />

  <button onClick={compute}>Compute</button>

  <h1>Result: {result}</h1>
  </div>
}

export default App;