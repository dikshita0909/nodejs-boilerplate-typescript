import { model, Schema } from "mongoose";
import { IUser } from "./user.interface";

const userSchema : Schema<IUser> = new Schema({
    name: {
        type: String,
        required: [true,"Name is required!"]
    },
    email: {
        type: String,
        required: [true,"Email is required!"],
        unique: true,
    },
    password: {
        type: String,
        required: [true,"Password is required!"]
    },
   
});

const userModel = model<IUser>("users", userSchema);
export default userModel;