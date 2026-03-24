import type { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";

export const register = async (req:Request, res: Response) => {
    const user = await registerUser(req.body);
    res.status(201).json(user);
}

export const login = async (req:Request, res:Response) =>{
    const {email, password} = req.body;

    const {user, accessToken, refreshToken} = await loginUser(email, password);

    res.cookie("refreshToken", refreshToken,{
        httpOnly:true,
        secure: true
    });;
    res.json({user, accessToken})
}