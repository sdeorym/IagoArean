import db from "../config/db.js";

let projects = [];
export default async function retrievePrj(req, res) {
    try 
        {
            projects = await db.query(
                `SELECT id, name, situation FROM projects`);
            res.json(projects);
            
        }
    catch (error)
        {
            res.status(500).json({ 'error': error.message });
        }
};

export async function postPrj(req, res) {
    try
        {   
            const {categoria, name, situation} = req.body;
            
            const [result] = await db.query(
                `INSERT INTO projects (name, situation) VALUES (?, ?)`,
                [name, situation]
            );
            const [resultLink] = await db.query(
                `INSERT INTO categories_projects (categories_id, projects_id) VALUES (?, ?)`,
                [categoria, result.insertId]
            );

            return res.status(201).json({
                success: true,
                message: 'Proyecto creado con éxito',
                data: { id: result.insertId, name }
            });            
        }
    catch (error) 
        {
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor; no se añade nada'});
        }
};

export async function putPrj(req, res) {
    try
        {
            const { id } = req.params;
            const {categoria, name, situation} = req.body;

            const [result] = await db.query(
                `UPDATE projects SET name=?, situation=? WHERE id=?`,
                [name, situation, id]
            );

            const [resultLink] = await db.query(
                `UPDATE categories_projects SET categories_id=? WHERE projects_id=?`,
                [categoria, id]
            );
            

            return res.status(200).json({
                success: true,
                message: 'Proyecto actualizado con éxito',
                data: { id, name }
            });
        }
    catch (error) 
        {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor'});
        }
};

export async function delPrj(req, res) {
    try
        {
            const {id} = req.params;
            const [resultLink] = await db.query(
                `DELETE FROM categories_projects WHERE projects_id=?`,
                [id]
            );            
            const [result] = await db.query(
                `DELETE FROM projects WHERE id=?`, [id]
            );


            return res.status(200).json({
                success: true,
                message: 'Proyecto eliminado con éxito',
                data: { id }
            });
        }
    catch(error) 
        {
            console.error(error);
            return res.status(500).json({
            success: false,
            message: 'Error interno del servidor'});
        }
}