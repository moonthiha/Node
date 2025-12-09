import mongoose from "mongoose";

// const dbName = "bkk_shop";

export const dbConnection = async () => {
    try {
        const dbResponse = await mongoose.connect(`${process.env.MONGO_URI}`);
        console.log(`Mongo DB server connected success.`, mongoose.connection.host);
    } catch (error) {
        console.log("Mongo DB server error",error);
        process.exit(1);
    }
};
