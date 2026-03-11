import { ConflictException, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { User } from 'src/model/user.schema';
import { CreateUserDto } from './dto/create.user.dto';
import { CloudinaryService } from 'nestjs-cloudinary';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async getAllUsers(){
    const users = await this.userModel.find()

    return {
        success: true,
        data: users
    }
  }

  async register(payload: CreateUserDto, avatar: Express.Multer.File) {
    const existUser = await this.userModel.findOne({email: payload.email})

    if(existUser){
        throw new ConflictException()
    }
    const { url } = await this.cloudinaryService.uploadFile(avatar);

    await this.userModel.create({
      ...payload,
      avatar: url
    });

    return {
      success: true,
      message: 'User created',
    };
  }
}
