import { useState } from "react";
import "./App.css";

function App() {

  const [total, setTotal] = useState('');

  const handleClick = (e)=>{
        setTotal(total.concat(e.target.name));
  }

  const clear = () =>{
       setTotal('');
  }

  const handleDelete = () =>{
       setTotal(total.slice(0, -1))
  }
   
  const calculate = () => {
    setTotal(eval(total).toString());
  }

  return (
    <div className="App">
      <h1>Modern Calculator</h1>

      <div className="container">
        <form>
          <input type="text" value={total} />
        </form>

        <div className="keypad">
          <button onClick={clear} id="clear" className="highlight">
            AC
          </button>
          <button onClick={handleDelete} className="highlight">DEL</button>
          <button className="highlight" name='/'> &divide;</button>
          <button onClick={handleClick} name='7'>7</button>
          <button onClick={handleClick} name='8'>8</button>
          <button name='9' onClick={handleClick}>9</button>
          <button name='*' className="highlight" onClick={handleClick}>&times;</button>
          <button name='4' onClick={handleClick}>4</button>
          <button name='5' onClick={handleClick}>5</button>
          <button name='6' onClick={handleClick}>6</button>
          <button name='-' className="highlight" onClick={handleClick}>-</button>
          <button name='1' onClick={handleClick}>1</button>
          <button name='2' onClick={handleClick}>2</button>
          <button name='3' onClick={handleClick}>3</button>
          <button name='+' className="highlight" onClick={handleClick}>+</button>
          <button name='0' onClick={handleClick}>0</button>
          <button name='.' onClick={handleClick}>.</button>
          <button onClick={calculate} id="equal" className="highlight">
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
