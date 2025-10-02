import Joi from "joi";

const bookValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100).required().messages({
      "string.base": `"name" should be a type of 'text'`,
      "string.empty": `"name" cannot be empty`,
      "string.min": `"name" should have at least {#limit} characters`,
      "any.required": `"name" is a required field`,
    }),
    author: Joi.string().min(3).max(100).required().messages({
      "string.base": `"author" should be a type of 'text'`,
      "string.empty": `"author" cannot be empty`,
      "any.required": `"author" is a required field`,
    }),
    category: Joi.string().hex().length(24).required().messages({
      "string.hex": `"category" must be a valid ObjectId`,
      "any.required": `"category" is required`,
    }),
    publishedYear: Joi.number()
      .integer()
      .min(1500)
      .max(new Date().getFullYear())
      .required()
      .messages({
        "number.base": `"publishedYear" must be a number`,
        "number.min": `"publishedYear" should not be before {#limit}`,
        "number.max": `"publishedYear" cannot be in the future`,
        "any.required": `"publishedYear" is required`,
      }),
  });
  return schema.validate(body);
};

export default bookValidator;
