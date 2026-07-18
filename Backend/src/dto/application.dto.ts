export type Status = "Applied" | "Interview" | "Offer" | "Rejected"

export interface CreateApplicationDto {
    company: string,
    role: string,
    status?: Status,
    dateApplied?: Date,
    notes?: string,
    jobLink?: string,
    followUp?: boolean,
    user: string,
}

export interface UpdateApplicationDto {
    company?: string;
    role?: string;
    status?: Status;
    dateApplied?: Date;
    notes?: string;
    jobLink?: string;
    followUp?: boolean;
}