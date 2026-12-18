import Deletion from "@admin/Deletion";
import CreationMod from "@admin/CreationMod";

function FormModal({content, eliminar, modifiable, deletable, location, titre}) {
    console.log("Estás en FormModal, aquí es donde ocurre la magia de CRUD ", content, eliminar, deletable);
    return (
        <>
            <div className="caja">
                {eliminar ? <Deletion eliminar={eliminar} deletable={deletable} location={location} /> : <CreationMod content={content} modifiable={modifiable} location={location} titre={titre}/>}
            </div>
        </>
    )
}

export default FormModal