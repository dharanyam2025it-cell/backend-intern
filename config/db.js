const mongoose=require('mongoose')

let connection=async()=>{
    try{
        await mongoose.connect(process.env.mongodburl)
        console.log("Db connected")
    }catch(error){
    console.log(error.message)
    process.exit(0)
    }
}

module.exports=connection