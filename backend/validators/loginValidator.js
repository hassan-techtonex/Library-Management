import Joi from "joi";

const loginValidator = (body) => {
  const schema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().min(6).required(),
  });
  return schema.validate(body);
};

export default loginValidator;
