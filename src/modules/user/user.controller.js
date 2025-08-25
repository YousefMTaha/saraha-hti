import { Router } from "express";
import * as userService from "./user.service.js";
import { auth } from "../../middleware/auth.middleware.js";
import { tokenTypeEnum } from "../../utils/security/token.js";

const userRouter = Router();
userRouter.get("/", auth(), userService.findUser);
userRouter.post(
  "/refresh-token",
  auth(tokenTypeEnum.refresh),
  userService.refreshToken
);
export default userRouter;
