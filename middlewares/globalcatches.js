const { stack } = require("../routes/userroutes")

let gobalerror=(err,req,res,next)=>{
    console.log(err,stack)
    res.status(500),send('something went wrong❌')
    next();
}

module.exports=globalerrors