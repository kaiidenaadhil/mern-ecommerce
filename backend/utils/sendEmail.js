const nodemailer = require("nodemailer");
const { logger } = require("./logger");

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.FROM_EMAIL || '"MERN Shop" <no-reply@mernshop.com>',
    to,
    subject,
    html,
  };

  const info = await transporter.sendMail(mailOptions);

  logger.info(`Email sent: ${info.messageId}`);
  logger.info(`Email accepted: ${JSON.stringify(info.accepted)}`);
  logger.info(`Email rejected: ${JSON.stringify(info.rejected)}`);
  console.log("EMAIL INFO ===>", info); // dev only
};

module.exports = sendEmail;
