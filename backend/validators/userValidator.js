import Joi from "joi";

const userValidator = (body) => {
  const schema = Joi.object({
    firstname: Joi.string().min(3).max(30).required(),
    lastname: Joi.string().min(3).max(30).required(),
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string(),
  });

  return schema.validate(body, { abortEarly: false }); // returns { value, error }
};

export default userValidator;
