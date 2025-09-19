import { connect, connection, set } from "mongoose";
import { MONGO_URL } from "../../config";

export const connectDB = () => {
  try {
    connect(MONGO_URL);
    set("debug", true);
    const mongoDB = connection;

    mongoDB
      .on("error", () => {
        console.error(`Error connection to MongoDB`);
      })
      .once("open", () => {
        console.log("connected to mongoDB.");
      });
      
  } catch (error) {
    console.error(`Error connection to MongoDB: ${error}`);
  }
};
