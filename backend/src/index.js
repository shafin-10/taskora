import app from "./app.js";
import config from "./config/index.js";
import connectDb from "./db/index.js";

const port = config.port || 8000;

connectDb()
    .then(() => {
        app.listen(port, () => {
            console.log(`App listening on port ${port}`);
        });
    })
    .catch((error) => {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1);
    });
