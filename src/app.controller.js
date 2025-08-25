import express from "express";
import connectDb from "./DB/db.connection.js";
import { globalErrHandling } from "./utils/response.js";
import userController from "./modules/user/user.controller.js";
import authController from "./modules/auth/auth.controller.js";
import { config } from "dotenv";
import path from "path";
config({ path: path.resolve("./src/config/.env.dev") });

async function bootstrap() {
  const app = express();
  const port = process.env.PORT || 3000;

  //Db
  await connectDb();

  app.use(express.json());

  app.use("/auth", authController);
  app.use("/user", userController);

  app.use(globalErrHandling);
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
}

export default bootstrap;
