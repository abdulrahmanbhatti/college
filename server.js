const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();


app.use(bodyParser.urlencoded({ extended: true }));


app.use(express.static(__dirname));


app.post('/send-email', (req, res) => {
    const { name, email, Subject, message } = req.body;

  
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'abdulrahmanbhatti677@gmail.com', 
            pass: 'googlea'     
        }
    });

  
    const mailOptions = {
        from: 'info@yourwebsite.com',
        to: 'avinash6252@gmail.com', 
        subject: 'New Form Submission: ' + Subject,
        text: `User Name: ${name}\nUser Email: ${email}\nSubject: ${Subject}\nUser Message: ${message}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).send("Kuch galti hui hai!");
        }
        console.log('Email sent: ' + info.response);
        
        res.redirect('/contact.html'); 
    });
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});