import Application from "../models/Application.js";
import type { CreateApplicationDto, UpdateApplicationDto } from "../dto/application.dto.js";


const createApplication = (applicationData: CreateApplicationDto) => {
    return Application.create(applicationData)
}

const updateApplication = (applicationData: UpdateApplicationDto) => {
    return
}