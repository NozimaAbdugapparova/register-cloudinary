import { Body, Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create.user.dto';

@Controller('users')
export class UsersController {
    constructor(
        private readonly userService : UsersService,
    ){}

    @Get('all')
    getAllUsers(){
        return this.userService.getAllUsers()
    }

    @Post('register')
    @UseInterceptors(FileInterceptor('avatar'))
    async register(
        @Body() payload : CreateUserDto,
        @UploadedFile() avatar: Express.Multer.File
    ){
        return this.userService.register(payload, avatar)
    }
}
