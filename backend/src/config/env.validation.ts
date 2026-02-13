import * as Joi from "joi";

export const envValidationSchema = Joi.object({
  DATABASE_URL: Joi.string()
    .uri()
    .required()
    .messages({ "any.required": "DATABASE_URL is missing in .env file" }),

  JWT_SECRET: Joi.string()
    .min(8)
    .required()
    .messages({ "any.required": "JWT_SECRET is required in .env file" }),

  GOOGLE_CLIENT_ID: Joi.string()
    .required()
    .messages({ "any.requried ": "GOOGLE_CLIENT_ID is required" }),

  GOOGLE_CLIENT_SECRET: Joi.string()
    .required()
    .messages({ "any.required ": "GOOGLE_CLIENT_SECRET is required" }),

  GOOGLE_CALLBACK_URL: Joi.string()
    .uri()
    .messages({ "any.required ": "GOOGLE_CALLBACK_URL is required" }),

  PORT: Joi.number().default(3000),
});
