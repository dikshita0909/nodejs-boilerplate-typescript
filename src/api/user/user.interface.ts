import mongoose from "mongoose";

export interface IUser extends mongoose.Document{
    name: String;
    email: String;
    password: String;
  
}