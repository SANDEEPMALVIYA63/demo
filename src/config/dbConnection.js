import mongoose from "mongoose";
import dbName from "../../constant.js";

const dbConnection = async () => {
  try {
    const mongoUrl = `${process.env.MONGODB_URL}/${dbName}`;
    await mongoose.connect(mongoUrl);
    console.log(`db connect successfully ${mongoUrl}`);
  } catch (error) {
    console.log(`db connection failed ${error}`);
    process.exit(1);
  }
};

export default dbConnection;
