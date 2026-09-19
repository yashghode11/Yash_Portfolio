const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const sendContactNotification = async ({
  name,
  email,
  phone,
  message,
}) => {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `New Portfolio Contact — ${name}`,
    text: `
New message from your portfolio.

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}

Message:
${message}
    `,
  });
};

module.exports = sendContactNotification;