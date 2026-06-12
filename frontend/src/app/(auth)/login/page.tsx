"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogIn } from "lucide-react";
import { login } from "@/lib/api/auth";
import { tokenStore } from "@/lib/auth/token-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      tokenStore.set(data.token);
      router.replace("/dashboard");
    }
  });

  return (
    <main className="flex min-h-screen bg-background">
      <section className="hidden flex-1 border-r bg-secondary/40 p-10 lg:flex lg:flex-col lg:justify-between">
        <div className="text-2xl font-semibold">XenoPilot</div>
        <div className="max-w-xl">
          <p className="text-4xl font-semibold tracking-normal">AI-native revenue operations, ready for the CRM layer.</p>
          <p className="mt-4 text-muted-foreground">A secure platform shell for teams that need authentication, API boundaries, and production deployment from day one.</p>
        </div>
      </section>
      <section className="flex flex-1 items-center justify-center p-6">
        <div className="absolute right-6 top-6"><ThemeToggle /></div>
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">Use your XenoPilot account to continue.</p>
          <form className="mt-8 space-y-5" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
              {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" {...form.register("password")} />
              {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
            </div>
            {mutation.error && <p className="text-sm text-destructive">{mutation.error.message}</p>}
            <Button className="w-full" type="submit" disabled={mutation.isPending}>
              <LogIn className="mr-2 h-4 w-4" />
              {mutation.isPending ? "Signing in" : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            No account? <Link className="font-medium text-primary" href="/register">Create one</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
