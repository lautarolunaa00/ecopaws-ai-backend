import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
import { ROLES, ROLES_LISTA } from "../config/roles.js";

const usuarioSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    surname: {
      type: String,
      trim: true,
      default: "",
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ROLES_LISTA,
      default: ROLES.USUARIO,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    verificationCode: {
      type: String,
    },
    verificationCodeExpires: {
      type: Date,
    },
    resetPasswordCode: {
      type: String,
    },
    resetPasswordCodeExpires: {
      type: Date,
    },
  },
  { timestamps: true },
);

usuarioSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = bcrypt.genSaltSync(10);
  this.password = bcrypt.hashSync(this.password, salt);
});

usuarioSchema.methods.generateVerificationCode = function () {
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  this.emailVerified = false;
  this.verificationCode = code;
  this.verificationCodeExpires = Date.now() + 15 * 60 * 1000;

  return code;
};

usuarioSchema.methods.comparePassword = function (userPassword) {
  return bcrypt.compareSync(userPassword, this.password);
};

usuarioSchema.methods.generateResetPasswordCode = function () {
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  this.resetPasswordCode = code;
  this.resetPasswordCodeExpires = Date.now() + 15 * 60 * 1000;

  return code;
};

export default model("Usuario", usuarioSchema);
