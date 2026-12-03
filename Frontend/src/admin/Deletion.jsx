import Button from "@components/Button";

function Deletion({eliminar, deletable, location}) {
    return (
        <>  
            <div className="userForm">
                <span>¿Confirmas que quieres borrar {eliminar.title}?</span>
                    <div className="twoButts">
                        <Button 
                            text="Borrar" 
                            classname="logging"
                        /> 
                        <Button 
                            text="Cancelar" 
                            classname="cancel"
                            onClick={() => deletable(null)}
                        />   
                    </div>        
            </div>          
        </>
    )
}

export default Deletion