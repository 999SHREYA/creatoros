import { Workspace } from "../models/workspace.model";

export const createWorkspace = async (name:string, userId:string) => {
    const workspace = await Workspace.create({
        name,
        owner:userId,
        members:[{user: userId, role:"ADMIN"}],

    });
    return workspace;
};


export const getUserWorkspaces  = async (userId : string) => {
    return Workspace.find({
        "member.user": userId,
    }).populate("owner", "name email")
};