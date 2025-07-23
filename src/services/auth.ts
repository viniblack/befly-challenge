import authAPI from "../lib/http/authAPI";
import type { LoginSchema } from "../lib/validations";

export async function authLogin(data: LoginSchema) {
  return await authAPI.login(data);
}