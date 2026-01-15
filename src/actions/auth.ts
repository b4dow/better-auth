"use server";
import { auth } from "@/lib/auth";
import { LoginI, RegisterI } from "@/types";
import { headers } from "next/headers";

export const signUp = async (data: RegisterI) => {
  try {
    const result = await auth.api.signUpEmail({
      body: {
        name: data.name,
        email: data.email,
        password: data.password,
      },
    });

    if (!result.user) {
      return {
        ok: false,
        message: "El usuario no se pudo crear",
      };
    }

    return {
      ok: true,
    };
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      message: "Hubo un error en la conexión de la DB",
    };
  }
};

export const signIn = async (data: LoginI) => {
  try {
    const response = await auth.api.signInEmail({
      body: {
        email: data.email,
        password: data.password,
      },
    });
    if (!response.user) {
      return {
        ok: false,
        message: "No existe el user",
      };
    }

    return {
      ok: true,
    };
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      message: "Hubo problemas en la conexión a la DB",
    };
  }
};

export const Logout = async () => {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });
  } catch (error) {
    console.log(error);
  }
};
