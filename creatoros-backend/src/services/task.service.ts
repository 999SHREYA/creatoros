import { Task } from "../models/task.model";
import { getIO } from "../sockets/socket";

// export const createTask = async (data:any, userId: string) =>{
//     return Task.create({
//         ...data,
//         createdBy: userId,
//     })
    
// }
export const createTask = async (data: any, userId: string) => {
  const task = await Task.create({
    ...data,
    createdBy: userId,
  });

  // 🔥 emit event
  const io = getIO();
  io.to(data.workspace).emit("taskCreated", task);

  return task;
};

export const getTasks = async(filters: any) =>{
    const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 10;
    const query:any ={};

    if(filters.workspaceId) query.workspace = filters.workspaceId;
      if(filters.projectId) query.workspace = filters.projectId;
      if(filters.status) query.workspace = filters.status;
      if(filters.priority) query.workspace = filters.priority;
      if(filters.assignTo) query.workspace = filters.assignTo;

    //    return Task.find(query)
    // .skip((page - 1) * limit)
    // .limit(limit)
    // .sort({ createdAt: -1 });
return Task.find(query)
.populate("assignTo", "name email")
.populate("createBy", "name");
};

export const updateTask = async (taskId: string, data:any, userId:string) =>{
      const task = await Task.findOne({
    _id: taskId,
    createdBy: userId,
  });

  if (!task) {
    throw { status: 403, message: "Not allowed" };
  }
    return Task.findByIdAndUpdate(taskId, data, {
        new:true,
    });
};

export const deleteTask = async (taskId:string) =>{
    return Task.findByIdAndDelete(taskId);
}