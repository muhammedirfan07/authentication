const  express= require('express')

const UserController =require('../controller/UsersController')
const router = express.Router()

router.post("/register",UserController.UserRegisterController)

router.post("/login",UserController.userLoginColler)


module.exports =router