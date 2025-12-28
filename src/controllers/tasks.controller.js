import {Task} from '../models/Task.js'
import {Project} from '../models/Project.js'


export const getTasks = async(req, res) => {
    try {
        const tasks = await Task.findAll()
        if (tasks.length === 0) return res.status(404).json({message: 'No tasks found'})
        res.status(200).json(tasks)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }

}

export const createTask = async (req, res) => {
    const {name, done, projectId} = req.body
    try {
        if (projectId !== undefined && projectId !== null) {
            const project = await Project.findByPk(projectId);
            if (!project) {
                return res.status(400).json({message: 'Proyecto no encontrado', projectId});
            }
        }
        const newTask = await Task.create({
            name,
            done,
            projectId
        });
        res.status(201).json(newTask)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }

}

export const updateTask = async(req, res) => {
    const {id} = req.params
    try {
        const task = await Task.findOne({
            where: {id}
        })
        if(!task) return res.status(404).json({message: 'Task not found'})
    
        //una forma de validacion
        /* if (Object.prototype.hasOwnProperty.call(req.body, 'projectId') &&
            req.body.projectId !== undefined && req.body.projectId !== null) {
            const project = await Project.findByPk(req.body.projectId);
            if (!project) {
                return res.status(400).json({message: 'Proyecto no encontrado', projectId: req.body.projectId});
            }
        } */

        //forma mas simple de validacion
        if (req.body.projectId) {  // Si existe Y no es null/undefined/0/false
            const project = await Project.findByPk(req.body.projectId);
            if (!project) {
                return res.status(400).json({message: 'Proyecto no encontrado'});
            }
        }
        /* seteamos todos los campso qeu vienen desde el body de la peticion para no setearlos uno a uno*/
        task.set(req.body);
        await task.save();
        res.status(200).json(task)
        
    } catch (error) {
        
    }

}

export const deleteTask = async(req, res) => {
    const {id} = req.params
    try {
        const task = await Task.findByPk(id)
        if(!task) return res.status(404).json({message: 'Task not found'})
        await Task.destroy({
            where: {id}
        })
        res.status(200).json({message: 'Task deleted successfully'});
    } catch (error) {
        res.status(500).json({message: error.message})
    }

}

export const getTaskById = async(req, res) => {
    const {id} = req.params
    try{
        const task = await Task.findOne({
            where: {id},
            attributes: ['id', 'name', 'done', 'projectId'],
        })
        if(!task) return res.status(404).json({message: 'Task not found'})
        res.status(200).json(task)
    }catch(error){

    }

}