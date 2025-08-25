import { rolesEnum, userModel } from "../../DB/Models/User.model.js";
import { asyncHandler, successResponse } from "../../utils/response.js";
import * as DBService from "../../DB/db.service.js";
import { generateHash } from "../../utils/security/hash.js";
import { encrypt } from "../../utils/security/encryption.js";
import { compareSync } from "bcryptjs";
import { generateToken, getSignatures } from "../../utils/security/token.js";
export const signup = asyncHandler(async (req, res, next) => {
  const { fullName, email, password, gender, phone } = req.body;

  if (await DBService.findOne({ model: userModel, filter: { email } }))
    return next(new Error("email already exist", { cause: 409 }));

  const user = await DBService.create({
    model: userModel,
    data: [
      {
        fullName,
        email,
        password: generateHash({ plainText: password }),
        gender,
        phone: encrypt({ value: phone }),
        // role: rolesEnum.admin,
      },
    ],
  });

  return successResponse({ res, status: 201, data: user });
});

export const login = asyncHandler(async (req, res, next) => {
  const { password, email } = req.body;

  const user = await userModel.findOne({ email });

  if (!user || !compareSync(password, user.password)) {
    return next(new Error("invalid info", { cause: 400 }));
  }

  const signatures = getSignatures(user.role);

  const access_token = generateToken({
    payload: { _id: user._id },
    signature: signatures.access_token_signature,
    options: { expiresIn: process.env.ACCESS_TOKEN_EXPIRE_IN },
  });

  const refresh_token = generateToken({
    payload: { _id: user._id },
    signature: signatures.refresh_token_signature,
    options: { expiresIn: process.env.REFRESH_TOKEN_EXPIRE_IN },
  });

  return successResponse({
    res,
    status: 200,
    data: { access_token, refresh_token },
    message: "login",
  });
});
