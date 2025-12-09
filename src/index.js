import { dbConnection } from "./databases/db.js";
import app from "./server.js";

const port = process.env.PORT || 3000;

dbConnection().then(
    app.listen(port,() => {
        console.log(`Server is running at port ${port}`);
        
    })
).catch(error => ("Mongo DB connection error", error))