import { Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, HttpException, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res, UseGuards, UseInterceptors } from "@nestjs/common";
import type { Response } from "express";
import { UsersService } from "./users.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UppercasePipe } from "../uppercase/uppercase.pipe.js";
import { AgePipe } from "../age/age.pipe.js";
import { TrimPipe } from "../trim/trim.pipe.js";
import { AuthGuard } from "../auth/auth.guard.js";
import { LoggingInterceptor } from "../logging/logging.interceptor.js";

@Controller('users')
// @UseInterceptors(LoggingInterceptor) // This will apply the LoggingInterceptor to all the methods in the UsersController
export class UsersController {
    // Constructor is a special method that is used to inject the UsersService into the UsersController
    // This is a private property that is used to inject the UsersService into the UsersController
    // if do not use this property, the UsersService will not be injected into the UsersController
    // and it will not be able to be used in the UsersController
    constructor(private usersService: UsersService) { }

    @Get()
    // @UseInterceptors(LoggingInterceptor) // This will apply the LoggingInterceptor to this method only
    getUsers(
        @Query('page') page: number,
        @Query('limit') limit: number
    ) {
        return {
            data: this.usersService.getUsers(page, limit),
            total: this.usersService.getTotalUsers(),
            page: page,
            limit: limit,
        }
    }

    @Get('all')
    findAll() {
        return this.usersService.findAll();
    }

    @Get('profile/:id')
    getProfile(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.getProfile(id);
    }

    @Get('price/:price')
    getPrice(@Param('price', ParseFloatPipe) price: number) {
        return {
            price: price,
            type: typeof price,
            message: 'Price is a float number',
        };
    }

    @Get('active/:active')
    getActive(@Param('active', ParseBoolPipe) active: boolean) {
        return {
            active: active,
            type: typeof active,
            message: 'Active is a boolean',
        };
    }

    @Get('user-limiy')
    getUserLimit(
        @Query(
            'limit',
            new DefaultValuePipe(10),
            ParseIntPipe
        ) limit: number
    ) {
        return {
            limit: limit,
            type: typeof limit,
            message: 'Limit is a number',
        };
    }

    @Get('total')
    getTotalUsers() {
        return {
            total: this.usersService.getTotalUsers(),
        };
    }

    @Post('create')
    @HttpCode(200)
    createUser(@Body() body: CreateUserDto) {
        return this.usersService.createUser(body);
    }

    @Get()
    findOne(@Res() res: Response) {
        return res.status(200).json({
            message: 'User found successfully',
            data: {
                id: 1,
                name: 'John Doe',
                email: 'john.doe@example.com',
            },
        });
    }

    @Put('update/:id')
    updateUser(
        @Param('id') id: string,
        @Body() body: any,
        @Res() res: Response
    ) {

        const user = this.usersService.updateUser(id, body);

        if (!user) {
            return res.status(404).json({
                message: 'User not found',
            });
        }

        return res.status(200).json({
            message: 'User updated successfully',
            data: user,
        });
    }

    @Patch('update/:id')
    updateUserPatch(
        @Param('id') id: string,
        @Body() body: any,
        @Res() res: Response
    ) {
        const user = this.usersService.updateUserPatch(id, body);

        if (!user) {
            return res.status(404).json({
                message: 'User not found',
            });
        }

        return res.status(200).json({
            message: 'User updated successfully',
            data: user,
        });
    }

    @Delete('delete/:id')
    deleteUser(
        @Param('id') id: string,
        @Res() res: Response
    ) {
        const user = this.usersService.deleteUser(id);
        return res.status(200).json({
            message: 'User deleted successfully',
            data: user,
        });
    }

    @Get('uppercase/:name')
    getUpperCase(@Param('name', UppercasePipe) name: string) {
        return {
            name: name,
            type: typeof name,
            message: 'Name is a string',
        };
    }

    @Get('age/:age')
    getAge(@Param('age', AgePipe) age: number) {
        return {
            age: age,
            type: typeof age,
            message: 'Age is a number',
        };
    }

    @Get('trim/:name')
    getTrim(@Param('name', TrimPipe) name: string) {
        return {
            name: name,
            type: typeof name,
            message: 'Name is a string',
        };
    }

    @Get('profile')
    @UseGuards(AuthGuard)
    getAuthenticatedProfile() {
        return {
            message: 'Profile fetched successfully',
        };
    }

    @Get(':userId')
    getUserId(@Param('userId', ParseUUIDPipe) userId: string) {
        return {
            userId: userId,
            type: typeof userId,
            message: 'UserId is a number',
        };
    }
}