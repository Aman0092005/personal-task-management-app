import { useEffect, useState } from 'react';
import ModalBox from './ModelBox';


// eslint-disable-next-line react/prop-types
const Task = ({ id, setKeys, setTotalTasks }) => {

  const [taskName, setTaskName] = useState('');


  const [updateName, setUpdateName] = useState('');
  const[isUpdateClicked, setIsUpdateClicked] = useState(false);

  const[isDelete, setIsDelete] = useState(false);

  const[isOpen,setIsOpen] = useState(false);
  


  useEffect(() => {

    if(updateName)
    {

      const storedName = sessionStorage.getItem(id);

      if (storedName) {
        sessionStorage.removeItem(id)
        sessionStorage.setItem(updateName, updateName);
        updateName('');
      }
      setIsUpdateClicked('');
    }else if(isDelete)
    {
      sessionStorage.removeItem(id);
      setKeys([...Object.keys(sessionStorage)]);
      setTotalTasks(Object.keys(sessionStorage).length);
      setIsDelete(false);
    }
    },[isUpdateClicked, isDelete]);
  


  return (
            <>
            <p onClick={() => setIsOpen(true)} >{id}</p>
            {!isUpdateClicked && <button onClick={() => setIsUpdateClicked(!isUpdateClicked)}>Update</button>}
            {isUpdateClicked && <div> <input type="text" name="" id="" value={updateName} onChange={(e) => setUpdateName(e.target.value)} /></div>}
            {isUpdateClicked && <button onClick={() => setIsUpdateClicked(!isUpdateClicked)} >Update</button>}
            <button onClick={() => setIsDelete(true)} >Delete</button> 
            <ModalBox  isOpen={isOpen} setIsOpen={setIsOpen} id={id} /> 
            </>
  )
};

export default Task;
