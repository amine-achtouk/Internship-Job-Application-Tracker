import Application from "../models/Application.js";
import type { CreateApplicationDto, UpdateApplicationDto , Status} from "../dto/application.dto.js";


const createApplication = (applicationData: CreateApplicationDto) => {
    return Application.create(applicationData)
}

const updateApplication = (applicationId: string ,updateData: UpdateApplicationDto) => {
    return Application.findByIdAndUpdate(applicationId, updateData, {
        new : true ,
        runValidators : true
    })
}

const deleteApplication = (applicationId: string) => {
    return Application.findByIdAndDelete(applicationId);
};

const getApplicationByStatus = (userId: string, status: Status) => {
    return Application.find({ user: userId, status: status }).sort({ dateApplied: -1 });
}

const getUserApplications = async (userId: string, filters: { status?: string; search?: string }, pagination: { page: number; limit: number }) => {
    const query: any = { user: userId };
    if (filters.status) {
        query.status = filters.status;
    }

    if (filters.search) {
        query.$or = [
            { company: { $regex: filters.search, $options: "i" } },
            { role: { $regex: filters.search, $options: "i" } }
        ];
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const data = await Application.find(query)
        .sort({ dateApplied: -1 })
        .skip(skip)
        .limit(pagination.limit);

    const totalResults = await Application.countDocuments(query);
    const totalPages = Math.ceil(totalResults / pagination.limit);

    return {
        metadata: {
            totalResults,
            totalPages,
            currentPage: pagination.page,
            limit: pagination.limit
        },
        data
    };
}


export default { createApplication, updateApplication, deleteApplication, getUserApplications}