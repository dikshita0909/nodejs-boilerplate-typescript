import { Container } from "typedi";
import { getMessage } from "./../../middlewares/responseFormatter";

export const CONSTANTS = {
  ROLE: {
      ADMIN: "admin",
      USER: "user",
  },

};

export const ThrowError: TypeofErrorFunc = (error, code = 400) => {
  if (typeof error === "string") {
    error = new Error(getMessage(error, "error"));
    error.status = code;
  }
  throw error;
};

Container.set("ErrorHandler", ThrowError);
