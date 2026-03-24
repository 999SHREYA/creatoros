import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title:{type:String, requried:true},
    description : {type:String},
    status:{
        type:String,
        enum:["TODO","IN_PROGRESS","DONE"],
        default:"TODO",
    },
    priority:{
        type:String,
        enum:["LOW", "HIGH", "MEDIIUM"],
        default:"MEDIUM"
    },

    project:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Project",
    },
    workspace:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Workspace",
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    attachments:[
        {url:String,
            publicID: String,
        },
    ],
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
      aiSummary: { type: String },
  aiSuggestions: { type: String },
},
{timestamps:true}
)

export const Task = mongoose.model("Task",taskSchema )