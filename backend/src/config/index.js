import dotenv from "dotenv";
import path from "path";

dotenv.config({
    path: path.resolve(process.cwd(), ".env"),
});

const isProduction =
    process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const primaryCorsOrigin = process.env.CORS_ORIGIN?.split(",")[0]?.trim();
const frontendUrl = (
    process.env.FRONTEND_URL ||
    (primaryCorsOrigin && primaryCorsOrigin !== "*" ? primaryCorsOrigin : "") ||
    "http://localhost:5173"
).replace(/\/+$/, "");

const config = {
    nodeEnv: process.env.NODE_ENV || "development",
    isProduction,
    port: process.env.PORT,
    cors_origin: process.env.CORS_ORIGIN,
    connection_string: process.env.MONGO_URI,

    access_token_secret: process.env.ACCESS_TOKEN_SECRET,
    access_token_expiry: process.env.ACCESS_TOKEN_EXPIRY,

    refresh_token_secret: process.env.REFRESH_TOKEN_SECRET,
    refresh_token_expiry: process.env.REFRESH_TOKEN_EXPIRY,

    resendApiKey: process.env.RESEND_API_KEY,
    mailtrapHost: process.env.MAILTRAP_SMTP_HOST,
    mailtrapPort: process.env.MAILTRAP_SMTP_PORT,
    mailtrapUser: process.env.MAILTRAP_SMTP_USER,
    mailtrapPass: process.env.MAILTRAP_SMTP_PASS,
    mailFrom: process.env.MAIL_FROM || "Taskora <onboarding@resend.dev>",

    serverUrl: process.env.SERVER_URL?.replace(/\/+$/, ""),
    frontendUrl,
    forgotPasswordUrl: (
        process.env.FORGOT_PASSWORD_REDIRECT_URL ||
        `${frontendUrl}/reset-password`
    ).replace(/\/+$/, ""),

    blobReadWriteToken: process.env.BLOB_READ_WRITE_TOKEN,
};

export default config;
