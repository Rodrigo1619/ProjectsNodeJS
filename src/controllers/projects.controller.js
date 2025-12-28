import {Project} from '../models/Project.js'
import {Task} from '../models/Task.js'

export const getProjects = async(req, res) => {
    try {
        const projects = await Project.findAll();
        //console.log(projects);
        res.json(projects);
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}
    
export const createProject = async (req, res) => {
    const { name, priority, description } = req.body;
    try {
        const newProject = await Project.create({
            name,
            priority,
            description
        });
        res.json(newProject);
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}

export const updateProject = async(req, res) => {

    try{
        const {id} = req.params;
        const {name, priority, description} = req.body;

        const project = await Project.findByPk(id);

        project.name = name;
        project.priority = priority;
        project.description = description;

        await project.save();
        res.status(200).json({message: "Proyecto actualizado correctamente", project});
    } catch (error) {
        return res.status(500).json({message: error.message});
    }

}

export const deleteProject = async(req, res) => {
    const { id } = req.params;
    try{
        /* si el id del proyecto no existe */
        const projectFound = await Project.findByPk(id);
        if(!projectFound){
            return res.status(404).json({message: "Proyecto no encontrado"});
        }

        await Project.destroy({
            where: {
                id
            }
        });
        res.status(200).json({message: "Proyecto eliminado correctamente"});
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}

export const getPorjectById = async(req, res) => {
    try {
        const { id } = req.params;
        /* ---------------------esto solo por pk---------------- */
        /* const project = await Project.findByPk(id);
        if(!project) return res.status(404).json({message: "Proyecto no encontrado"});
        res.status(200).json(project); */

        /* aprendiendo a usar findone */
        const project = await Project.findOne({
            where: { id },
            attributes: ['id', 'name', 'description', 'priority'] /* seleccionando solo estos campos */
        })
        if(!project) return res.status(404).json({message: "Proyecto no encontrado"});
        res.status(200).json(project);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getProjectTasks = async(req, res) => {
    const { id } = req.params;
    try {
        const tasks = await Task.findAll({
            where: { projectId: id }
        });
        if (tasks.length === 0) return res.status(404).json({ message: 'No tasks found for this project' });
        res.status(200).json({message: 'Tareas del proyecto', tasks});
    } catch (error) {
        return res.status(500).json({message: error.message});
    }

}