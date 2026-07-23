"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema, RegisterInput } from "@/schemas/registerSchema";

export default function RegisterForm() {
  const router = useRouter();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setError("");

    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.message);
      return;
    }

    router.push("/login");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4 rounded-lg border p-6 shadow"
    >
      <h1 className="text-2xl font-bold text-center">
        Créer un compte
      </h1>

      <div>
        <input
          type="text"
          placeholder="Nom complet"
          {...register("name")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">
          {errors.name?.message}
        </p>
      </div>

      <div>
        <input
          type="email"
          placeholder="Adresse email"
          {...register("email")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">
          {errors.email?.message}
        </p>
      </div>

      <div>
        <input
          type="password"
          placeholder="Mot de passe"
          {...register("password")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">
          {errors.password?.message}
        </p>
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          {...register("confirmPassword")}
          className="w-full rounded border p-2"
        />
        <p className="text-sm text-red-500">
          {errors.confirmPassword?.message}
        </p>
      </div>

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded bg-blue-600 p-2 text-white"
      >
        {isSubmitting ? "Création..." : "Créer un compte"}
      </button>
    </form>
  );
}