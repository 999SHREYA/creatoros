// doubts
import type { Request, Response } from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../services/task.service";

export const create = async (req:any, res:Response)=>{
    const task = await createTask(req.body, req.user.id);
    res.status(201).json(task);
};

export const list = async(req:Request, res:Response)=>{
    const tasks= await getTasks(req.query);
    res.json(tasks);
};


export const update = async(req:any, res:Response)=>{
        const userId = (req as any).user?.id;

    const task = await updateTask(req.params.id, req.body, userId);
    res.json(task);
};

export const remove = async(req: any, res: Response)=>{
    await deleteTask(req.params.id);
    res.json({message:"Task deleted"});
}