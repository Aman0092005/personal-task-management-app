import { useEffect, useState } from 'react';
import Taskcard from './Taskcard';


// eslint-disable-next-line react/prop-types
const Task = ({ id, setKeys, setTotalTasks, v, isDuplicate, setIsCloning, setCloneDeleteId, isCloning, setPreviousId, updateId, setUpdateId }) => {

  const [taskName, setTaskName] = useState('');


  const [updateName, setUpdateName] = useState('');
  const[isUpdateClicked, setIsUpdateClicked] = useState(false);

  const[isDelete, setIsDelete] = useState(false);

  const[isOpen,setIsOpen] = useState(false);

  const[isHover, setIsHover] = useState(false);
 

  useEffect(() => {

    if(updateName)
    {

      const storedName = sessionStorage.getItem(id);

      if (storedName) {
        sessionStorage.removeItem(id)
        sessionStorage.setItem(updateName, v);
        setKeys([...Object.entries(sessionStorage)]);
        setUpdateName('');
      }
      setIsUpdateClicked(false);
    }else if(isDelete)
    {
      sessionStorage.removeItem(id);
      setKeys([...Object.entries(sessionStorage)]);
      setTotalTasks(Object.keys(sessionStorage).length);
      setIsDelete(false);
    }
    },[isUpdateClicked, isDelete]);
  


  return (
            <Taskcard
            isHover={isHover}
            setIsHover={setIsHover}
            isUpdateClicked={isUpdateClicked}
            setIsUpdateClicked={setIsUpdateClicked}
            updateName={updateName}
            setUpdateName={setUpdateName}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            setKeys={setKeys}
            setIsDelete={setIsDelete}
            id={id}
            v={v}
            isDuplicate={isDuplicate}
            setIsCloning={setIsCloning}
            setCloneDeleteId={setCloneDeleteId}
            isCloning={isCloning}
            setPreviousId={setPreviousId}
            updateId={updateId}
            setUpdateId={setUpdateId}
            />
  )
};

export default Task;
