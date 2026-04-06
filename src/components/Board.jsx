import {useState, useEffect} from 'react';
import Task from './Task';

const Board = () => {

  

  const [totalTasks, setTotalTasks] = useState(0);
  
  const[isTaskClicked, setIsTaskClicked] = useState(false);

  const[taskName, setTaskName] = useState('');

  const[keys, setKeys] = useState([]);

  const[isClone, setIsClone] = useState(false);
  const[duplicateTasks, setDuplicateTasks] = useState([]);
  const[cloneKey, setCloneKey] = useState('');
  const[isCloning, setIsCloning] = useState(false);
  const[cloneDeleteId, setCloneDeleteId] = useState('');
  const[updateId, setUpdateId] = useState('');
  const[previousId, setPreviousId] = useState();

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

  useEffect(() => {
    if(cloneKey)
    {
      setDuplicateTasks([ ...duplicateTasks, ...keys.filter((value) => value[0] === cloneKey)]);
      setCloneKey('');
    }else if(cloneDeleteId)
    {
      setDuplicateTasks(duplicateTasks.filter((value) => value[0] !== cloneDeleteId));
      setCloneDeleteId('');
    }else if(updateId)
    {
      setDuplicateTasks(duplicateTasks.filter((values) => {
        if(values[0] === previousId)
          return values[0] = updateId;
      }))
      // setPreviousId('');
    }

  },[isCloning]);

 
  return (
    <div className="container">
      <h2>Tasks ({totalTasks})</h2>
      <button className='clone-btn' onClick={() => setIsClone(!isClone)} >{isClone?"Close":"Clone Task"}</button>
      {isClone && keys.map((i,index) => <p key={i[0]} onClick={() => {setCloneKey(i[0]); setIsCloning(!isCloning);}}>Task{index+1}: {i[0]}</p>)}

      {!isTaskClicked && <button className='task-bn' onClick={() => setIsTaskClicked(!isTaskClicked)}>Create Task</button>}
      
      {isTaskClicked && <input type='text' value={taskName} onChange={(e) => setTaskName(e.target.value)} placeholder='Enter your task' ></input>}
      {isTaskClicked && <button onClick={increment} >Create</button>}

      <ul className='task-container'>
      {keys.map((i) => (
        <li key={i[0]}><Task id={i[0]} setKeys={setKeys} setTotalTasks={setTotalTasks} v={i[1]} isDuplicate={false} /></li>
      ))}
      </ul>

      {duplicateTasks.length>0 && <h2>Duplicate</h2>}
      <ul className='task-container'>
      {duplicateTasks.map((i) => (
        <li key={i[0]}><Task 
        id={i[0]} 
        setKeys={setKeys} 
        setTotalTasks={setTotalTasks} 
        v={i[1]} 
        isDuplicate={true} 
        setIsCloning={setIsCloning} 
        setCloneDeleteId={setCloneDeleteId} 
        isCloning={isCloning}
        setPreviousId={setPreviousId}
        updateId={updateId}
        setUpdateId={setUpdateId}
        />
        </li>
      ))}
      </ul>

    </div>
  );
};

export default Board;
