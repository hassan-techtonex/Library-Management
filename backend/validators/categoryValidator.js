import Joi from "joi";

const categoryValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100).required().messages({
      "string.base": `"name" should be a type of 'text'`,
      "string.empty": `"name" cannot be empty`,
      "string.min": `"name" should have at least {#limit} characters`,
      "any.required": `"name" is a required field`,
    }),
  });
  return schema.validate(body);
};

export default categoryValidator;
