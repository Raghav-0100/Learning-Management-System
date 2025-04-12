import { z } from "zod";
 
const userSchema = z.object({
  email: z.string({
    required_error: "Email is required",
    invalid_type_error: "Email must be a string",
  }).email({ message: "Invalid email address" }),
  username: z
    .string({
      required_error: "Username is required"
    })
    .min(3, { message: "Username alteast 3 characters long" }),
  password: z
    .string({
      required_error: "Password is required"
    })
    .min(6, { message: "Password alteast 6 characters long" }),
});


const userloginSchema = z.object({
  identifier: z
    .string({
      required_error: "Either Username or email are required",
      invalid_type_error: "Email must be a string",
    }),
  password: z
    .string({
      required_error: "Password is required"
    })
});


export { userSchema, userloginSchema};