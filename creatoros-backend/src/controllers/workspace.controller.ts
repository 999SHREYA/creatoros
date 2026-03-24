import type { Request,Response } from "express";
import { createWorkspace, getUserWorkspaces } from "../services/workspace.service";

export const create = async(req:any, res:Response) => {
    const workspace = await createWorkspace(
        req.body.name,
        req.user.id
    );
    res.status(201).json(workspace);

};

export const getMyWorkspaces = async(req:any, res:Response) =>{
    const workspaces = await getUserWorkspaces(req.user.id);
    res.json(workspaces)
}