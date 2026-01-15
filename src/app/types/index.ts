import { z } from "zod";

const LoginFormSchema = z.object({
  email: z.email(),
  password: z.string(),
});

type LoginI = z.infer<typeof LoginFormSchema>;
