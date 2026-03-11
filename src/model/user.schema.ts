import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({type: String})
  fullname: string;

  @Prop({type: String})
  phoneNumber: string;

  @Prop({type: Number})
  age: number;

  @Prop({type: String, unique: true})
  email: string

  @Prop({type: String})
  password: string;

  @Prop({type: String})
  avatar: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

