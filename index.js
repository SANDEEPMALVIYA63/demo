import app from "./app.js";
import dotenv from "dotenv";
import dbConnection from "./src/config/dbConnection.js";

dotenv.config({
  path: "./.env",
});

dbConnection()
.then(() => {
  app.listen(process.env.PORT || 8000,()=>{
    console.log(`server is running on ${process.env.PORT}`);
    
  })
})
.catch(()=>{
    console.log(`server running is faild  `);
    
})