import {useState, useEffect} from 'react';
import Task from './Task';

const Board = () => {

  const [totalTasks, setTotalTasks] = useState(0);
  
  const[isTaskClicked, setIsTaskClicked] = useState(false);

  const[taskName, setTaskName] = useState('');

  const[keys, setKeys] = useState([]);


  const increment = () => {
    
    // setTimeout(() => {
      // a blocking process that should run before we increment totalTasks value
      // this is commented out for the assignment , but we need it to be here
      // blockingFunction()
      
    // setTotalTasks(totalTasks + 1);
    // setIsTaskClicked(!isTaskClicked);
    // }, 500);
    setIsTaskClicked(!isTaskClicked);
  };
  

  
  useEffect(() => {
  
  },[totalTasks]);

  
  useEffect(() => {
    if(taskName)
    {
      const check = sessionStorage.getItem(taskName);
      if(!check)
      {
        sessionStorage.setItem(taskName, 'Pending');
      }
      setTaskName('');
    }
    setKeys([...Object.entries(sessionStorage)]);
    setTotalTasks(Object.keys(sessionStorage).length);

  },[isTaskClicked]);

 
  return (
    <div className="container">
      <h2>Tasks ({totalTasks})</h2>
      <button>Clone Task</button>

      {!isTaskClicked && <button onClick={() => setIsTaskClicked(!isTaskClicked)}>Create Task</button>}
      
      {isTaskClicked && <input type='text' value={taskName} onChange={(e) => setTaskName(e.target.value)} placeholder='Enter your task' ></input>}
      {isTaskClicked && <button onClick={increment} >Create</button>}

      <ul className='task-container'>
      {keys.map((i) => (
        <li key={i[0]}><Task id={i[0]} setKeys={setKeys} setTotalTasks={setTotalTasks} v={i[1]} /></li>
      ))}
      </ul>
    </div>
  );
};

export default Board;
