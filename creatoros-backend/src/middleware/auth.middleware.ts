import jwt from "jsonwebtoken"

export const protect = (req:any, res:any, next:any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if(!token)
        return res.status(401).json({message:"unauthorized"})
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRTE!);
        req.user = decoded;
        next();
    }
    catch{
        res.status(401).json({message:"Invalid token "})
    }
}

export const authorized = (...roles:string[]) => {
    return (req:any, res:any , next:any) =>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message: "FOrbidden"});

        }

        next();
    };
}