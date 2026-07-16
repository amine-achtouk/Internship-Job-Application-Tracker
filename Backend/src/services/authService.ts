import authRepository from "../repositories/authRepository.js";
import type { CreateUserDto, LoginUserDto } from "../dto/auth.dto.js";
import AppError from "../utils/AppError.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import bcrypt from "bcrypt"



const refreshAccessToken = async (refreshToken: string) => {
    if (!refreshToken) throw new AppError('No refresh token', 401);

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) throw new AppError('Invalid or expired refresh token', 401);

    const user = await authRepository.findById(decoded.id);
    if (!user) throw new AppError('User not found', 401);

    const accessToken = generateAccessToken(user._id.toString());
    return { accessToken };
}

const registerUser = async (userData: CreateUserDto) => {
    const { username, email, password } = userData;

    const existUser = await authRepository.findUserByEmail(email);
    if (existUser) throw new AppError('User Already Exist', 400);

    const hashPassword = await bcrypt.hash(password, 12);
    const createUser = await authRepository.createUser({
        username,
        email,
        password: hashPassword,
    });

    const accessToken = generateAccessToken(createUser._id.toString());
    const refreshToken = generateRefreshToken(createUser._id.toString());
    return { user: createUser, accessToken, refreshToken };

}


const loginUser = async (userData: LoginUserDto) => {
    const { email, password } = userData;

    const findUser = await authRepository.findUserByEmailWithPassword(email);
    if (!findUser) throw new AppError('Invalid email or password', 401);

    const isMatchPassword = await bcrypt.compare(password, findUser.password);
    if (!isMatchPassword) throw new AppError('Invalid email or password', 401);

    const accessToken = generateAccessToken(findUser._id.toString());
    const refreshToken = generateRefreshToken(findUser._id.toString());
    return { user: findUser, accessToken, refreshToken };
}

export default { refreshAccessToken, registerUser, loginUser}