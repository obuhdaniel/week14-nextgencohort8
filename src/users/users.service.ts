import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto.js';
import { ChangePasswordDTO } from './dto/change-user-password.dto.js';
import { PasswordRateLimitService } from '../password-rate-limit/password-rate-limit.service.js';

@Injectable()
export class UsersService {
  fakeUsers = [
    {
      name: 'Miracle Tijani',
      email: 'miracle.tijani@example.com',
      password: '123456'
    },
  ];

  constructor(private readonly rateLimitService: PasswordRateLimitService)
  {}

  changePassword(dto: ChangePasswordDTO){
  
    const {email, oldPassword, newPassword} = dto;


    //find the user first

    const user = this.fakeUsers.find(
      (user)=> user.email.toLowerCase() === email.toLowerCase(),);

    if(!user){
      throw new HttpException(
        'No user found', HttpStatus.NOT_FOUND
      )
    }
    //if user is found, let us update the password on the array`

    //but before that let us check if the password matches
    if( user.password !== oldPassword){
      throw new HttpException(
        'Password doesnt match',
        HttpStatus.BAD_REQUEST
      )
    }

    user.password = newPassword;

    //record as success

    //the interesting this here is that the user service or controller
    //  do not need to manually check if the password change has been done
    //  multiple times nbecause this is handled already by the middleware
    this.rateLimitService.recordSuccessfulChange(email);

    //return success response


    return{
      statusCode: HttpStatus.OK,
      message: 'Password reset successful'
    }

    
  }
  fetchUsers() {
    return this.fakeUsers;
  }

  createUser(user: CreateUserDto) {
    this.fakeUsers.push(user);
    return {
      user: user,
      sucess: 'user create sucessfully',
    };
  }

  findUserById(id: number) {
    return { id, name: 'miracle', email: 'm@gmail.com' };
  }
}
