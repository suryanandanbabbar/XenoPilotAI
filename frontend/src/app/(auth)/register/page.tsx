"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserPlus } from "lucide-react";
import { register } from "@/lib/api/auth";
import { tokenStore } from "@/lib/auth/token-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", password: "" } });
  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      tokenStore.set(data.token);
      router.replace("/dashboard");
    }
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="absolute right-6 top-6"><ThemeToggle /></div>
      <div className="w-full max-w-sm">
        <Link href="/login" className="text-2xl font-semibold">XenoPilot</Link>
        <h1 className="mt-10 text-2xl font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Set up the first user for your workspace.</p>
        <form className="mt-8 space-y-5" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" autoComplete="name" {...form.register("name")} />
            {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
            {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" autoComplete="new-password" {...form.register("password")} />
            {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
          </div>
          {mutation.error && <p className="text-sm text-destructive">{mutation.error.message}</p>}
          <Button className="w-full" type="submit" disabled={mutation.isPending}>
            <UserPlus className="mr-2 h-4 w-4" />
            {mutation.isPending ? "Creating account" : "Create account"}
          </Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground">
          Already registered? <Link className="font-medium text-primary" href="/login">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
