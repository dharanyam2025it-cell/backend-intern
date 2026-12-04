const nodemailer = require("nodemailer");
require('dotenv').config()
let sendemail=async(email,username)=>{
//create a transport
let transporter=await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'process.env.gmailuser',
        pass:'process.env.gmsilpass'
    }
})

//compose your message
let messageformat={
    from: 'process.env.gmailuser', // sender address
    to: email, // list of recipients
    subject: "ACCOUNT CREATION", // subject line
    text: `Hii, ${username} You are Registered Succesfully✅`, // plain text body
    html: `<b>Hii, ${username} You are Registered Succesfully✅</b>`, // HTML body
  }

//send the email
await transporter.sendMail(messageformat)

console.log("Email sent")
}

module.exports=sendemail;