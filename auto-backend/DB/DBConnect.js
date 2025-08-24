const mongoose =require('mongoose')

const dcconnections =process.env.DBCONNECT
mongoose.connect(dcconnections).then(res=>{
    console.log("the database is conneted ..");
    
}).catch(err=>{
    console.log("connection loosed");
    console.log(err);
    
})