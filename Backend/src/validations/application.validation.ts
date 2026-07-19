import Joi from "joi";

const allowedStatuses = ["Applied", "Interview", "Offer", "Rejected"];

export const createApplicationSchema = Joi.object({
  company: Joi.string().required().trim().messages({
    "string.empty": "Company name is required",
    "any.required": "Company name is required",
  }),
  role: Joi.string().required().trim().messages({
    "string.empty": "Job role is required",
    "any.required": "Job role is required",
  }),
  status: Joi.string()
    .valid(...allowedStatuses)
    .default("Applied")
    .messages({
      "any.only": `Status must be one of the following: ${allowedStatuses.join(", ")}`,
    }),
  dateApplied: Joi.date().iso().default(() => new Date()),
  notes: Joi.string().allow("").default(""),
  jobLink: Joi.string().uri().allow("").messages({
    "string.uri": "Job link must be a valid URL",
  }),
  followUp: Joi.boolean().default(false),
});

export const updateApplicationSchema = Joi.object({
  company: Joi.string().trim(),
  role: Joi.string().trim(),
  status: Joi.string().valid(...allowedStatuses).messages({
    "any.only": `Status must be one of the following: ${allowedStatuses.join(", ")}`,
  }),
  dateApplied: Joi.date().iso(),
  notes: Joi.string().allow(""),
  jobLink: Joi.string().uri().allow("").messages({
    "string.uri": "Job link must be a valid URL",
  }),
  followUp: Joi.boolean(),
}).min(1);