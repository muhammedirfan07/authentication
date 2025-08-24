require("dotenv").config()
const express =require("express")
const cors =require('cors')
const router = require("./Routers/router")
require('./DB/DBConnect')

const autoServer =express()
autoServer.use(express.json())
autoServer.use(cors())
autoServer.use(router)

const PORT =3000 || process.env.PORT

autoServer.listen(PORT,()=>{
    console.log(`
    -------------------------
    the port running ${PORT}
    ------------------------- `); 
})
