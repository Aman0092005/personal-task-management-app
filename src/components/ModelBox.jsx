import {useEffect, useState} from "react";






function ModalBox({isOpen, setIsOpen, id, v, setKeys, isHover})
{
    const[isStatus, setIsStatus] = useState(false);
    const[newStatus, setNewStatus] = useState('');


    useEffect(() => {
        if(newStatus)
        {
            sessionStorage.setItem(id,newStatus);
            setKeys(Object.entries(sessionStorage))
        }
    },[isStatus]);

    return <div id="m1" className={`modal-container ${!isOpen?"display-none":""}`} >
        <h3 className="modal-heading">{id}</h3>
        <div className="modal-inner-container">
            <p>Status</p>
            <div>
                {!isStatus && <p>{v}</p>}
                {!isStatus && <span onClick={() => setIsStatus(true)} >✏️</span>}
                {isStatus && <input type="text" value={newStatus} onChange={(e) => setNewStatus(e.target.value)} />}
                {isStatus && <button onClick={() => setIsStatus(false)} >Change</button>}
            </div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); setIsOpen(false)} } >Close</button>
    </div>
}






export default ModalBox;