
export const APPLICATION_STATUS = {
  APPLIED: "applied",
  INTERVIEW: "interview",
  OFFER: "offer",
  REJECTED: "rejected",
} as const;


export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;



export const RESPONSE_MESSAGES = {
  AUTH: {
    REGISTER_SUCCESS: "User registered successfully.",
    LOGIN_SUCCESS: "Logged in successfully.",
    EMAIL_ALREADY_EXISTS: "This email is already registered.",
    INVALID_CREDENTIALS: "Incorrect email or password.",
    UNAUTHORIZED: "Unauthorized access, please log in first.",
    TOKEN_EXPIRED: "Session expired, please log in again.",
    INVALID_TOKEN: "Invalid verification token.",
  },
  APPLICATION: {
    CREATED: "Job application added successfully.",
    UPDATED: "Job application updated successfully.",
    DELETED: "Job application deleted successfully.",
    NOT_FOUND: "The requested job application was not found.",
  },
  SERVER: {
    INTERNAL_ERROR: "Internal server error, please try again later.",
  }
} as const;