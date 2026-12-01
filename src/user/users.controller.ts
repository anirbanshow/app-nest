import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Put, Query, Res } from "@nestjs/common";
import type { Response } from "express";
import { UsersService } from "./users.service.js";

@Controller('users')
export class UsersController {
    // Constructor is a special method that is used to inject the UsersService into the UsersController
    // This is a private property that is used to inject the UsersService into the UsersController
    // if do not use this property, the UsersService will not be injected into the UsersController
    // and it will not be able to be used in the UsersController
    constructor(private usersService: UsersService) { }

    @Get()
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
    getProfile(@Param('id') id: string) {
        return this.usersService.getProfile(id);
    }

    @Get('total')
    getTotalUsers() {
        return {
            total: this.usersService.getTotalUsers(),
        };
    }

    @Post('create')
    @HttpCode(200)
    createUser(@Body() body: any) {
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
}