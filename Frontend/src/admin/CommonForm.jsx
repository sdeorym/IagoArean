import '@styles/Admin.css';

function CommonForm({content}) {
    return(
        <>
            <div className="textbox">
                <label htmlFor="project">Proyecto</label>
                <input type="text" id="proyecto" name="project" placeholder={content.title} required />
            </div>
            <div className="textbox">
                <label htmlFor="situation">Detalle</label>
                <input type="text" id="situation" name="situation" placeholder={content.situation} required />
            </div>                         
        </>
    )

}

export default CommonForm