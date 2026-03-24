import type { Request, Response } from "express";
import { createProject, getProject } from "../services/project.service";

export const create = async (req:any, res:Response) =>{
    const project = await createProject(
        req.body.name,
        req.body.workspaceId,
        req.user.id
    );
    res.status(201).json(project);
};

export const list = async (req:any, res:Response) =>{
    const projects = await getProject(
        req.params.workspaceId
    );
    res.json(projects);
}