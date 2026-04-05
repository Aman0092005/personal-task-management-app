import { useEffect, useState } from 'react';

// eslint-disable-next-line react/prop-types
const Task = ({ id, setKeys }) => {

  const [taskName, setTaskName] = useState('');


  const [updateName, setUpdateName] = useState('');
  const[isUpdateClicked, setIsUpdateClicked] = useState(false);

  // useEffect(() => {
  //   if (taskName) {
  //     const storedName = sessionStorage.getItem(taskName);

  //     if (!storedName) {
  //       sessionStorage.setItem(taskName, taskName);
  //     }
  //   }

  // }, [taskName, id]);


  useEffect(() => {

    if(updateName)
    {

      const storedName = sessionStorage.getItem(id);

      if (storedName) {
        sessionStorage.removeItem(id)
        sessionStorage.setItem(updateName, updateName);
        setKeys([...Object.keys(sessionStorage)]);
      }
      setIsUpdateClicked('');
      // setTaskName();
    }
    },[isUpdateClicked]);
  


  return <>
            <p>{id}</p>
            {!isUpdateClicked && <button onClick={() => setIsUpdateClicked(!isUpdateClicked)}>Update</button>}
            {isUpdateClicked && <div> <input type="text" name="" id="" value={updateName} onChange={(e) => setUpdateName(e.target.value)} /></div>}
            {isUpdateClicked && <button onClick={() => setIsUpdateClicked(!isUpdateClicked)} >Update</button>}
        </>;
};

export default Task;
