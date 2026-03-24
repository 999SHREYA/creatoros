import { Project } from "../models/project.model";

export const createProject = async (name:string, workspaceId: string,
    userId:string
) => {
    return Project.create({
        name,
        workspace: workspaceId,
        createdBy:userId,
    });
};

export const getProject = async (workspaceId:string) =>{
    return Project.find({ workspace:workspaceId})
};