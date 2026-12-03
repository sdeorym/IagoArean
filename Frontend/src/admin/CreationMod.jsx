import Button from "@components/Button";
import ImageForm from "@admin/ImageForm";
import CommonForm from "@admin/CommonForm";

function CreationMod({content, modifiable, location, titre}) {
    return (
        <>  
            <form className="userForm">
                <h2>Creación o modificación de contenido - {titre}</h2>
                {location != "proyectos" ? <ImageForm content={content} location={location} /> : <CommonForm content={content} />}                        
                <span>¿Quieres guardar los cambios?</span>
                <div className="twoButts">
                    <Button 
                        text="Guardar" 
                        classname="logging"
                    /> 
                    <Button 
                        text="Cancelar" 
                        classname="cancel"
                        onClick={() => modifiable(null)}
                    />   
                </div> 
            </form>       
        </>
    )
}

export default CreationMod