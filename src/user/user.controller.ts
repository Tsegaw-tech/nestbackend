import { Body, Controller, Get, Param, Query, Post } from '@nestjs/common';
import { UserService } from './user.service';

//@Get('all')  //GET /user/all
//@Get(':id')  //GET /user/:id
//@Post()      //POST /user
//@Put(':id')  //PUT /user/:id
//@Delete(':id') // DELETE /user/:id

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  //GET /user
  @Get()
  getUser(@Query('name') name?: string) {
    return this.userService.getUsers(name);
  }

  @Get(':id')
  getUserById(@Param('id') id:string){
    return {id, name: "Dani Nigatu"}
  }

  @Post()
  createUser(@Body() body:any){
    return{Message:"User created successfully"}
  }
}
