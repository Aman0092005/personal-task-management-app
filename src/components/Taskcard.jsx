import ModalBox from './ModelBox';











function Taskcard({isHover, setIsHover, isUpdateClicked, setIsUpdateClicked, updateName, setUpdateName, setIsDelete, id, isOpen, setIsOpen, v, setKeys, isDuplicate, setIsCloning, setCloneDeleteId, isCloning, setPreviousId, updateId, setUpdateId})
{
    return (
        <div className='task-box-container' >
                <p onClick={() => setIsOpen(true)} >{id}</p>
                {!isUpdateClicked && !isDuplicate &&  <button onClick={() => { setIsUpdateClicked(!isUpdateClicked)}}>Update</button>}
                {isUpdateClicked && <div> <input type="text" name="" id="" value={updateName} onChange={(e) => {setUpdateName(e.target.value)}} /></div>}
                {isUpdateClicked && <button onClick={() => {setIsUpdateClicked(!isUpdateClicked);}} >Update</button>}
                <button onClick={() => {isDuplicate? setIsCloning(!isCloning): setIsDelete(true); isDuplicate? setCloneDeleteId(id):""}} >Delete</button> 
                <ModalBox  isOpen={isOpen} setIsOpen={setIsOpen} id={id} v={v} setKeys={setKeys} isHover={isHover} /> 
                </div>
    )
}




export default Taskcard;