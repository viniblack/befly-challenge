import { z } from "zod"

export const loginSchema = z.object({
  username: z.string().min(1, "Nome de usuário é obrigatório"),
  password: z.string().min(1, 'Senha é obrigatório')
})

export type LoginSchema = z.infer<typeof loginSchema>