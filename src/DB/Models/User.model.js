import { model, Schema } from "mongoose";

export const genderEnum = { male: "Male", female: "Female" };
export const rolesEnum = { user: "user", admin: "admin" };

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 2,
      maxLength: [20, "firstName must be greater than 20"],
    },
    lastName: {
      type: String,
      required: true,
      minLength: 2,
      maxLength: [20, "lastName must be greater than 20"],
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: {
        values: Object.values(genderEnum),
        message: `gender must be ${Object.values(genderEnum)} not {VALUE}`,
      },
      default: genderEnum.male,
    },
    role: {
      type: String,
      enum: Object.values(rolesEnum),
      default: rolesEnum.user,
    },
    confirmEmail: Date,
  },
  {
    timestamps: true,
    toObject: {
      virtuals: true,
    },
    toJSON: {
      virtuals: true,
    },
  }
);

userSchema
  .virtual("fullName")
  .set(function (value) {
    const [firstName, lastName] = value.split(" ");
    this.set({ firstName, lastName });
  })
  .get(function () {
    return this.firstName + " " + this.lastName;
  });

export const userModel = model("User", userSchema);
