"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
} from "@/components/ui/card";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { RegisterFormSchema, RegisterI } from "@/types";
import { RegisterForm } from "@/components/RegisterForm";
import { useRouter } from "next/navigation";
import { signUp } from "@/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

export default function Register() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<RegisterI>({
    resolver: zodResolver(RegisterFormSchema),
  });

  const handleForm: SubmitHandler<RegisterI> = async (formData) => {
    const { ok, message } = await signUp(formData);
    if (!ok) {
      toast.error(message);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Register to your account</CardTitle>
          <CardDescription>Create a new account </CardDescription>
          <CardAction>
            <Button variant="link">
              <Link href="/signin">Sign In</Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleForm)} noValidate>
            <RegisterForm register={register} errors={errors} />
            <Button type="submit" className="mt-5 w-full" disabled={isLoading}>
              {isLoading ? "Registring in..." : "Register"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
