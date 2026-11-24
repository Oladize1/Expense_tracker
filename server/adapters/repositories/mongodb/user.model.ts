import {Schema, Document, Types, model} from "mongoose";

export interface IUser extends Document {
    _id: Types.ObjectId,
    email: string,
    password: string,
    expenses: Types.ObjectId[]
}

const userSchema: Schema<IUser> = new Schema({
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    expenses: [
        {
        type: Schema.Types.ObjectId,
        ref: 'Expense'
    }
    ]
})

export const UserModel = model<IUser>('User', userSchema)