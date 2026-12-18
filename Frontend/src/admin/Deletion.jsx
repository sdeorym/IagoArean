import Button from "@components/Button";
import { useData } from "../context/DataContext";

function Deletion({eliminar, deletable, location}) {  
    const { refresh } = useData();
    const handleDelete = async () => {
        let whereTo ="";
        if (location === "proyectos") {
            console.log("Todavía no puedes borrar", location);
            return;
        } else if (location === "categorias") {
            console.log("Vamos a borrar", location, eliminar.id);
            whereTo = `/admin/category/${eliminar.id}`;
        } else {
            console.log("Todavía no puedes borrar", location);
            return;
        }
        try {
            const response = await fetch(whereTo, {method: 'DELETE'});
            if (!response.ok) throw new Error(`Error ${response.status}`);
            const result = await response.json();
            await refresh();
            deletable(null);
        }
        catch(error) {
            alert(`ERROR. Por favor, inténtalo más tarde.`);
            console.error(error);
        }
    }
    return (
        <>  
            <div className="userForm">
                <span>¿Confirmas que quieres borrar {eliminar.title}?</span>
                    <div className="twoButts">
                        <Button 
                            text="Borrar" 
                            classname="logging"
                            onClick={handleDelete}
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