import mongoose from "mongoose";
import config from "../config/index.js";

const globalCache = globalThis.__taskoraMongooseCache || {
    conn: null,
    promise: null,
};

globalThis.__taskoraMongooseCache = globalCache;

const connectDb = async () => {
    if (globalCache.conn && mongoose.connection.readyState === 1) {
        return globalCache.conn;
    }

    if (!config.connection_string) {
        throw new Error("MONGO_URI environment variable is not configured");
    }

    if (!globalCache.promise) {
        globalCache.promise = mongoose
            .connect(config.connection_string, {
                bufferCommands: false,
            })
            .then((mongooseInstance) => {
                console.log("MongoDB connected");
                return mongooseInstance;
            })
            .catch((error) => {
                globalCache.promise = null;
                console.error("MongoDB connection error:", error);
                throw error;
            });
    }

    globalCache.conn = await globalCache.promise;
    return globalCache.conn;
};

export default connectDb;
