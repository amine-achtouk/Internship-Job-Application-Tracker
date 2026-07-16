import type { Request, Response } from "express";
import authService from "../services/authService.js";
import catchAsync from "../utils/catchAsync.js";

const refreshToken = catchAsync(async( req: Request, res: Response ) => {
    const token = req.cookies.refreshToken
    const accessToken = await authService.refreshAccessToken(token)
    res.status(200).json({ success: true, data: { accessToken } })
})


const registerUser = catchAsync(async( req: Request, res: Response ) => {
    const { user, accessToken, refreshToken: newRefreshToken } = await authService.registerUser(req.body)
    res.cookie('refreshToken', newRefreshToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
    res.status(201).json({ success: true, data: { user: user ,accessToken}})

})


const loginUser = catchAsync(async ( req: Request, res: Response ) =>{
    const { user, accessToken, refreshToken: newRefreshToken } = await authService.loginUser(req.body)
    res.cookie('refreshToken', newRefreshToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
    res.status(200).json({ success: true, data: { user, accessToken } });
})

export default { refreshToken, registerUser, loginUser }