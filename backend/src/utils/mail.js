import Mailgen from "mailgen";
import nodemailer from "nodemailer";
import config from "../config/index.js";


const emailVerificationMailgenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to taskora! We're very excited to have you on board.",
      action: {
        instructions: "To verify your email, please click here:",
        button: {
          color: "#22BC66", // Optional action button color
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const passwordResetMailgenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro:
        "We received a request to reset the password for your Taskora account.",
      action: {
        instructions: "To reset your password, please click the button below:",
        button: {
          color: "#b9bc22",
          text: "Reset Password",
          link: passwordResetUrl,
        },
      },
      outro:
        "If you did not request a password reset, please ignore this email. Your account is safe, and no changes have been made. For security reasons, this link will expire in 20 minutes.",
    },
  };
};

const sendEmail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Taskora",
      link: "https://taskoralink.com",
    },
  });

  const emailTextual = mailGenerator.generatePlaintext(
    options.mailgenContent
  );

  const emailHtml = mailGenerator.generate(options.mailgenContent);

  const transporter = nodemailer.createTransport({
    host: config.mailtrapHost,
    port: Number(config.mailtrapPort),
    secure: false,
    auth: {
      user: config.mailtrapUser,
      pass: config.mailtrapPass,
    },
  });

  const mail = {
    from: config.mailFrom,
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };

  try {
    const info = await transporter.sendMail(mail);
    console.log("Email sent successfully:", info.messageId);
    return info;
  } catch (error) {
    console.error("Email service failed:", error);
    throw error;
  }
};

export { emailVerificationMailgenContent, passwordResetMailgenContent, sendEmail };
