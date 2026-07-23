"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, LoginInput } from "@/schemas/loginSchema";

export default function LoginForm() {
  const router = useRouter();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setError("");

    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4 rounded-lg border p-6 shadow"
    >
      <h1 className="text-center text-2xl font-bold">
        Connexion
      </h1>

      <div>
        <input
          type="email"
          placeholder="Adresse email"
          {...register("email")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">{errors.email?.message}</p>
      </div>

      <div>
        <input
          type="password"
          placeholder="Mot de passe"
          {...register("password")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">{errors.password?.message}</p>
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded bg-blue-600 p-2 text-white"
      >
        {isSubmitting ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}