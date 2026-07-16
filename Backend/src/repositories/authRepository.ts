import User from "../models/User.js";
import type { CreateUserDto } from "../dto/auth.dto.js";

const createUser = (userData: CreateUserDto) => {
    return User.create(userData)
}

const findUserByEmail = (email: string) => {
    return User.findOne({ email });
};

const findById = (userId: string) => {
    return User.findById(userId);
};

const findUserByEmailWithPassword = (email: string) => {
    return User.findOne({ email }).select('+password');
};

export default { createUser, findUserByEmail, findById, findUserByEmailWithPassword }