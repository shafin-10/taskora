import dotenv from "dotenv";
import path from "path";

dotenv.config({
    path: path.resolve(process.cwd(), ".env"),
});

const config = {
    port: process.env.PORT,
    cors_origin: process.env.CORS_ORIGIN,
    connection_string: process.env.MONGO_URI,

    access_token_secret: process.env.ACCESS_TOKEN_SECRET,
    access_token_expiry: process.env.ACCESS_TOKEN_EXPIRY,

    refresh_token_secret: process.env.REFRESH_TOKEN_SECRET,
    refresh_token_expiry: process.env.REFRESH_TOKEN_EXPIRY,

    mailtrapHost: process.env.MAILTRAP_SMTP_HOST,
    mailtrapPort: process.env.MAILTRAP_SMTP_PORT,
    mailtrapUser: process.env.MAILTRAP_SMTP_USER,
    mailtrapPass: process.env.MAILTRAP_SMTP_PASS,
    mailFrom: process.env.MAIL_FROM || "mail.taskora@example.com",
    serverUrl : process.env.SERVER_URL,
    forgotPasswordUrl: process.env.FORGOT_PASSWORD_REDIRECT_URL,
};

export default config;
