import { User } from "../models/user.model";
import { hashPassword, comparePassword } from "../uils/hash";
import { generateAccessToken, generateRefreshToken } from "../uils/jwt";

export const registerUser = async(data:any) => {
    const existing = await User.findOne({email:data.email});
    if(existing) throw {status:400, message:"User Already exist"};

    const hashed = await hashPassword(data.password);

    const user = await User.create({
        ...data, password:hashed,
    });
    return user;
}

export const loginUser = async (email:string, passowrd:string)=>{
    const user = await User.findOne({email});

    if(!user) throw {status:400, message:"invalid cred"};

    const isMatch = await comparePassword(passowrd, user.password);
    if(!isMatch)
        throw {status:400, message: "invalid Credentials"}

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    return {user, accessToken, refreshToken};

}