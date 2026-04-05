






function ModalBox({isOpen, setIsOpen, id})
{

    return <div className={`modal-container ${!isOpen?"display-none":""}`}>
        <h3 className="modal-heading">{id}</h3>
        <div className="modal-inner-container">
            <p>Status</p>
            <p>PENDING</p>
        </div>
        <button onClick={() => setIsOpen(false)} >Close</button>
    </div>
}






export default ModalBox;