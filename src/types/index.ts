import { z } from "zod";

export const LoginFormSchema = z.object({
  email: z.email({
    error: "El email no es valido",
  }),
  password: z.string({
    error: "la  password no puede estar vacia",
  }),
});

export type LoginI = z.infer<typeof LoginFormSchema>;

export const RegisterFormSchema = z
  .object({
    name: z.string().min(4, {
      error: "El nombre no puede ir vacio ",
    }),
    email: z.email({
      error: "Correo Invalido",
    }),
    password: z.string().min(8, {
      error: "Minimo 8 caracteres",
    }),
    repeat_password: z.string(),
  })
  .refine((val) => val.password === val.repeat_password, {
    error: "Las password no coinciden",
    path: ["repeat_password"],
  });

export type RegisterI = z.infer<typeof RegisterFormSchema>;
