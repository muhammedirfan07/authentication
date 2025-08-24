const Users =require("../model/UserModal")
const jwt =require('jsonwebtoken')

exports. UserRegisterController =async(req,res)=>{
    console.log("inside the the loging controller,..");
    const {name,email,password}=req.body
    console.log(req.body);
    try {
        const existUser =await Users.findOne({email})
        if(existUser){
          
            res.status(406).json({message:"email alreasdy exixt plz login.."})
        }else{
            const newUser = new Users({name,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    } catch (error) {
        res.status(401).json(error)
    }
    
    
}

exports.userLoginColler =async(req,res)=>{
    console.log("inside the login controller..");
    const {email,password}=req.body
    console.log(email,password);
    try {
        const existingUser = await Users.findOne({email,password})
        if(existingUser){
              const token =jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
            res.status(200).json({user:existingUser,token})
        }else{
            res.status(406).json({message:"incorrect email and password"})
        }
        
    } catch (error) {
        res.status(401).json(error)
        
    }
    

    
}