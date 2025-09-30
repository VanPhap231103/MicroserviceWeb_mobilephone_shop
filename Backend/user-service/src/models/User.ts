import { mongoose } from '../config/database';

export interface IRoleRef {
  _id: string;
  name: string;
}

export interface IUser {
  _id?: string;
  username: string;
  password: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  avatar?: string;
  active: boolean;
  role_id: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new mongoose.Schema<IUser>({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true, trim: true },
  phone: { type: String },
  avatar: { type: String },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export const UserModel = mongoose.model<IUser>('User', userSchema);



