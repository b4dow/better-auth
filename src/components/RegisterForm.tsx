import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { RegisterI } from "@/types";
import { ErrorMessage } from "./ErrorMessage";

interface RegisterFormProps {
  register: UseFormRegister<RegisterI>;
  errors: FieldErrors<RegisterI>;
}

export function RegisterForm({ register, errors }: RegisterFormProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          {...register("name", {
            required: "Este campo es obligatorio",
          })}
          type="text"
          placeholder="pepito"
          required
        />
        {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          {...register("email", {
            required: "Este campo es obligatorio",
          })}
          type="email"
          placeholder="m@example.com"
          required
        />
        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          {...register("password", {
            required: "Este campo es obligatorio",
          })}
          type="password"
          placeholder="********"
          required
        />
        {errors.password && (
          <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="repeat_password">Repeat Password</Label>
        <Input
          {...register("repeat_password", {
            required: "Este campo es obligatorio",
          })}
          type="password"
          placeholder="********"
          required
        />
        {errors.repeat_password && (
          <ErrorMessage>{errors.repeat_password.message}</ErrorMessage>
        )}
      </div>
    </div>
  );
}
