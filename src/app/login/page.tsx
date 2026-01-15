"use client";
import { LoginForm } from "@/components/LoginForm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { SubmitHandler, useForm } from "react-hook-form";
import { LoginI } from "../types";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<LoginI>();

  const handleForm: SubmitHandler<LoginI> = (data) => {
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(handleForm)} noValidate>
            <LoginForm register={register} errors={errors} />
            <Button type="submit" className="mt-5 w-full" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
