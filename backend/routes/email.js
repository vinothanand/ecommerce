const nodemailer = require('nodemailer');

const sendEmail = async Options => {
    const transport ={
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        auth: {
            user:process.env.SMTP_USER,
            pass:process.env.SMTP_PASS
        }
    }

    const transporter = nodemailer.createTransport(transport);

    const message = {
        from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM_EMAIL}>`,
        to: Options.email,
        subject: Options.subject,
        text: Options.message
    }
    console.log('message',message);

  await transporter.sendMail(message);

}

module.exports = sendEmail;