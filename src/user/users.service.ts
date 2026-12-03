import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto.js";

@Injectable() // This is a decorator that allows the class to be injected as a dependency
// in other words, it allows the class to be used as a dependency in other classes
// if do not use this decorator, the class will not be injected as a dependency
// and it will not be able to be used in other classes
export class UsersService {

    private users: { id: number, name: string, email: string, password: string }[] = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', password: '123456' },
        { id: 2, name: 'Jane Doe', email: 'jane.doe@example.com', password: '123456' },
        { id: 3, name: 'John Smith', email: 'john.smith@example.com', password: '123456' },
        { id: 4, name: 'Jane Smith', email: 'jane.smith@example.com', password: '123456' },
        { id: 5, name: 'John Doe', email: 'john.doe@example.com', password: '123456' },
        { id: 6, name: 'Jane Doe', email: 'jane.doe@example.com', password: '123456' },
        { id: 7, name: 'John Smith', email: 'john.smith@example.com', password: '123456' },
        { id: 8, name: 'Jane Smith', email: 'jane.smith@example.com', password: '123456' },
        { id: 9, name: 'John Doe', email: 'john.doe@example.com', password: '123456' },
        { id: 10, name: 'Jane Doe', email: 'jane.doe@example.com', password: '123456' },
    ];

    getUsers(page: number, limit: number) {
        const startIndex = (page - 1) * limit;
        return this.users.slice(startIndex, limit);
    }

    findAll() {
        return this.users;
    }

    getProfile(id: number) {
        const user = this.users.find(user => user.id === id);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
            // working with custom exception filter
        }
        return user;
    }

    getTotalUsers() {
        return this.users.length;
    }

    createUser(CreateUserDto: CreateUserDto) {

        const user = {
            id: this.users.length + 1,
            ...CreateUserDto
        };

        this.users.push(user);
        return {
            message: 'User created successfully',
            data: CreateUserDto
        };
    }

    updateUser(id: string, body: any) {
        const index = this.users.findIndex(user => user.id === parseInt(id));
        const user = this.users[index];

        if (!user) {
            throw new NotFoundException('User not found');
        }

        this.users[index] = {
            id,
            ...body
        };

        return user;
    }

    updateUserPatch(id: string, body: any) {
        const index = this.users.findIndex(user => user.id === parseInt(id));
        const user = this.users[index];

        if (!user) {
            throw new NotFoundException('User not found');
        }

        this.users[index] = { ...user, ...body };
        return user;
    }

    deleteUser(id: string) {
        const index = this.users.findIndex(user => user.id === parseInt(id));
        const user = this.users[index];

        if (!user) {
            throw new NotFoundException('User not found');
        }

        this.users.splice(index, 1);
        return user;
    }
}