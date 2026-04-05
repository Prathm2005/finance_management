const jwt= require("jsonwebtoken");

module.exports=(req,res,next)=>{
    const authHeader=req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({message:"No token present in header"});
    }

    const token= authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({ message: "Token missing" });
    }

    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    } catch (error) {
        console.log(error); 
        res.status(500).json({message:"Token is invalid"})
    }
}