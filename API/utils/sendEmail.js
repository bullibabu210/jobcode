const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your_email@gmail.com',
    pass: 'your_app_password'
  }
});

const sendEmail = async ({ to, subject, html }) => {
  await transporter.sendMail({
    from: '"Job Portal" <your_email@gmail.com>',
    to,
    subject,
    html
  });
};

module.exports = sendEmail;