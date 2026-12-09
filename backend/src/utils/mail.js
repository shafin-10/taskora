import Mailgen from "mailgen";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import config from "../config/index.js";

const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to Taskora! We're very excited to have you on board.",
            action: {
                instructions: "To verify your email address, click the button below:",
                button: {
                    color: "#4f46e5",
                    text: "Verify your email",
                    link: verificationUrl,
                },
            },
            outro:
                "Need help or have questions? Just reply to this email — we'd love to help.",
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
                instructions: "To reset your password, click the button below:",
                button: {
                    color: "#d97706",
                    text: "Reset Password",
                    link: passwordResetUrl,
                },
            },
            outro:
                "If you did not request a password reset, you can safely ignore this email. This link expires in 20 minutes.",
        },
    };
};

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Taskora",
            link: config.frontendUrl || "https://taskora.vercel.app",
        },
    });

    const emailTextual = mailGenerator.generatePlaintext(
        options.mailgenContent,
    );
    const emailHtml = mailGenerator.generate(options.mailgenContent);

    // Primary provider: Resend (production-ready transactional email)
    if (config.resendApiKey) {
        const resend = new Resend(config.resendApiKey);
        const { data, error } = await resend.emails.send({
            from: config.mailFrom,
            to: Array.isArray(options.email) ? options.email : [options.email],
            subject: options.subject,
            text: emailTextual,
            html: emailHtml,
        });

        if (error) {
            console.error("Resend email service failed:", error);
            throw new Error(error.message || "Failed to send email via Resend");
        }

        console.log("Email sent via Resend:", data?.id);
        return data;
    }

    // Fallback provider: SMTP (e.g., Mailtrap or custom SMTP for local dev)
    if (config.mailtrapHost && config.mailtrapUser && config.mailtrapPass) {
        const port = Number(config.mailtrapPort) || 587;
        const transporter = nodemailer.createTransport({
            host: config.mailtrapHost,
            port,
            secure: port === 465,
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
            console.log("Email sent via SMTP:", info.messageId);
            return info;
        } catch (error) {
            console.error("SMTP email service failed:", error);
            throw error;
        }
    }

    throw new Error(
        "Email service is not configured. Set RESEND_API_KEY (recommended) or SMTP environment variables.",
    );
};

export {
    emailVerificationMailgenContent,
    passwordResetMailgenContent,
    sendEmail,
};
