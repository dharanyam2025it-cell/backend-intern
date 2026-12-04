    const express = require('express');
    const dns = require('dns');
    dns.setServers(['8.8.8.8', '8.8.4.4']);
    console.log("DNS Servers:", dns.getServers());

    const helmet=require('helmet')
    const morgan=require('morgan')
    const cors=require('cors')
    const connection=require('./config/db')
    const limiter=require('./middlewares/ratelimit')
    const globalerrors=require('./middlewares/globalcatches')
    require('dotenv').config();
    const app = express()
    const port=process.env.port || 3000

    //routes
    const productrouter=require('./routes/productroutes')
    const userrouter=require('./routes/userroutes')

    

    //MIDDLEWARE
    app.use(express.json())
    app.use(morgan('combined'))
    app.use(cors())
    app.use(limiter)
    app.use('/',productrouter)
    app.use('/api',userrouter)
    app.use(helmet())
    app.use(globalerrors)


    app.get('/health',(req,res)=>{
        res.json({msg:"server is active🟢"})
    })
    
    app.listen(port,()=>{
        console.log(`server is running on ${port}`) 
        connection();
    })

