import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { LoginI } from "@/app/types";
import { ErrorMessage } from "./ErrorMessage";

interface LoginFormProps {
  register: UseFormRegister<LoginI>;
  errors: FieldErrors<LoginI>;
}

export function LoginForm({ register, errors }: LoginFormProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          {...register("email", {
            required: "Este campo es obligatorio",
          })}
          type="email"
          placeholder="m@example.com"
          required
          formNoValidate
        />
        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
      </div>
      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <a
            href="#"
            className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
          >
            Forgot your password?
          </a>
        </div>
        <Input
          {...register("password", {
            required: "Este campo es obligatorio",
          })}
          type="password"
          required
          formNoValidate
        />
        {errors.password && (
          <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}
      </div>
    </div>
  );
}
