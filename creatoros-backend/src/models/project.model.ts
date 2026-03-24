import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    name: {type:String, require:true},
    workspace: {type:mongoose.Schema.Types.ObjectId,
        ref:"Workspace",
    }, 
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }
}, {timestamps:true})

export const Project = mongoose.model("Project", projectSchema);