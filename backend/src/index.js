import app from "./app.js";
import config from "./config/index.js";
import connectDb from "./db/index.js";


const port = config.port || 3000;

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`App listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("failed to connect to mongodb");
  });

  