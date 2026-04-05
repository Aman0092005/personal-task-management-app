import {useState, useEffect} from 'react';
import Task from './Task';

const Board = () => {

  const [totalTasks, setTotalTasks] = useState(0);
  
  const[isTaskClicked, setIsTaskClicked] = useState(false);

  const[taskName, setTaskName] = useState('');

  const[keys, setKeys] = useState([]);


  const increment = () => {
    
    setTimeout(() => {
      // a blocking process that should run before we increment totalTasks value
      // this is commented out for the assignment , but we need it to be here
      // blockingFunction()
      
    // setTotalTasks(totalTasks + 1);
    setIsTaskClicked(!isTaskClicked);
    }, 500);
    
  };
  

  
  useEffect(() => {
  
  },[totalTasks]);

  
  useEffect(() => {
    if(taskName)
    {
      const check = sessionStorage.getItem(taskName);
      if(!check)
      {
        sessionStorage.setItem(taskName, taskName);
      }
      setTaskName('');
    }
    setKeys([...Object.keys(sessionStorage)]);
    setTotalTasks(Object.keys(sessionStorage).length);

  },[isTaskClicked]);

 
  return (
    <div className="container">
      <h2>Tasks ({totalTasks})</h2>
      <button>Clone Task</button>
      {/* <button onClick={increment}>Create Task</button> */}
      {!isTaskClicked && <button onClick={() => setIsTaskClicked(!isTaskClicked)}>Create Task</button>}
      
      {isTaskClicked && <input type='text' value={taskName} onChange={(e) => setTaskName(e.target.value)} placeholder='Enter your task' ></input>}
      {isTaskClicked && <button onClick={increment} >Create</button>}

      <ul className='task-container'>
      {/* {Array.from(Array(totalTasks).keys()).map((i) => (
        <li key={i}><Task id={i}  /></li>
      ))} */}
      {keys.map((i) => (
        <li key={i}><Task id={i} setKeys={setKeys} /></li>
      ))}
      </ul>
    </div>
  );
};

export default Board;
