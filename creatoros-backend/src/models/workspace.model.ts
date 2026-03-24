import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema({
    name:{ type:String, require:true},
    owner:{type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    members:[
        {
            user:{
                type: mongoose.Schema.Types.ObjectId,
                ref:"User",
            },
            role:{
                type:String,
                enum: ["ADMIN", "MEMBER"],
                default: "MEMBER",
            },
        },
    ],
}, {timestamps:true})

export const Workspace = mongoose.model("Workspace", workspaceSchema)