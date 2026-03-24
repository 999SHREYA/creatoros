import jwt from "jsonwebtoken";
export const generateAccessToken = (user:any) => {
    return jwt.sign(
        {
        id: user._id, role:user.role
    }, process.env.JWT_SECRTE!,
    {expiresIn:"15min"}
)
}

export const generateRefreshToken = (user:any) => {
    return jwt.sign({
        id:user._id, 
        role:user.role,

    },
    process.env.JWT_SECRTE!,
    {expiresIn:"7d"}

)
}