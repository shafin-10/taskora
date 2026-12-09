import fs from "fs/promises";
import path from "path";
import config from "../config/index.js";

function sanitizeFilename(originalName = "file") {
    const cleaned = path
        .basename(originalName)
        .replace(/[^a-zA-Z0-9._-]/g, "_");
    return `${Date.now()}-${cleaned}`;
}

/**
 * Persists an uploaded Multer memory file:
 * 1. Vercel Blob when BLOB_READ_WRITE_TOKEN is configured
 * 2. Local `./public/images` folder when running locally (non-Vercel)
 * 3. Base64 data URI fallback on Vercel serverless when no Blob store is attached
 */
export async function saveUploadedFile(file, { folder = "uploads", baseUrl = "" } = {}) {
    if (!file || !file.buffer) {
        throw new Error("Invalid file upload payload");
    }

    const safeFilename = sanitizeFilename(file.originalname);

    if (config.blobReadWriteToken) {
        const { put } = await import("@vercel/blob");
        const blob = await put(`${folder}/${safeFilename}`, file.buffer, {
            access: "public",
            contentType: file.mimetype,
            token: config.blobReadWriteToken,
        });

        return {
            url: blob.url,
            localPath: blob.url,
        };
    }

    if (!process.env.VERCEL) {
        const imagesDir = path.resolve(process.cwd(), "public", "images");
        await fs.mkdir(imagesDir, { recursive: true });
        const diskPath = path.join(imagesDir, safeFilename);
        await fs.writeFile(diskPath, file.buffer);

        const cleanBase = baseUrl.replace(/\/+$/, "");
        return {
            url: `${cleanBase}/images/${safeFilename}`,
            localPath: diskPath,
        };
    }

    // Serverless fallback (1 MB Multer limit keeps data URIs small and safe)
    const base64 = file.buffer.toString("base64");
    return {
        url: `data:${file.mimetype};base64,${base64}`,
        localPath: "",
    };
}

export async function deleteUploadedFile(fileRef) {
    if (!fileRef) return;

    try {
        if (config.blobReadWriteToken && /^https?:\/\//i.test(fileRef)) {
            const { del } = await import("@vercel/blob");
            await del(fileRef, { token: config.blobReadWriteToken });
            return;
        }

        if (!process.env.VERCEL && !/^https?:\/\//i.test(fileRef) && !fileRef.startsWith("data:")) {
            await fs.unlink(fileRef);
        }
    } catch {
        // Ignore cleanup errors for already-removed files
    }
}
