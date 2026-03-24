import { Workspace } from "../models/workspace.model";
export const checkWorkspaceAccess = async (
    req:any,
    res:any,
    next:any
) =>
{
    const workspaceId = req.body.workspaceId || req.params.workspaceId;

    const workspace =await Workspace.findOne({
        _id:workspaceId,
        "members.user":req.user.id,
    });
    if(!workspace){
        return res.status(403).json({
            message:"Access denied to workspace"
        });
    }
    next();
}