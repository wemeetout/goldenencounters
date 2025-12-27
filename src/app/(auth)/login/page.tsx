"use client";

import { useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { User, Crown } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") as "gentleman" | "lady" | null;
  const [role, setRole] = useState<"gentleman" | "lady">(initialRole || "gentleman");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      // In a real app, this would use Supabase Auth
      // For now, we redirect to dashboard with the selected role
      router.push(`/dashboard?role=${role}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-gold-400 font-bold mb-2">We Meet Out</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <Card className="border-gold-900/30 bg-black/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-center text-xl">Welcome Back</CardTitle>
            <CardDescription className="text-center">Select your persona to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div 
                onClick={() => setRole("gentleman")}
                className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center gap-3 transition-all duration-300 ${role === "gentleman" ? "bg-gold-400/10 border-gold-400" : "bg-black/20 border-zinc-800 hover:border-zinc-600"}`}
              >
                <div className={`p-3 rounded-full ${role === "gentleman" ? "bg-gold-400 text-black" : "bg-zinc-800 text-gray-400"}`}>
                  <User className="w-6 h-6" />
                </div>
                <span className={`font-medium ${role === "gentleman" ? "text-gold-400" : "text-gray-400"}`}>Gentleman</span>
              </div>

              <div 
                onClick={() => setRole("lady")}
                className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center gap-3 transition-all duration-300 ${role === "lady" ? "bg-gold-400/10 border-gold-400" : "bg-black/20 border-zinc-800 hover:border-zinc-600"}`}
              >
                <div className={`p-3 rounded-full ${role === "lady" ? "bg-gold-400 text-black" : "bg-zinc-800 text-gray-400"}`}>
                  <Crown className="w-6 h-6" />
                </div>
                <span className={`font-medium ${role === "lady" ? "text-gold-400" : "text-gray-400"}`}>Lady</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="example@domain.com" required className="bg-black/50 border-zinc-800 focus:border-gold-400" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required className="bg-black/50 border-zinc-800 focus:border-gold-400" />
              </div>
              <Button type="submit" variant="gold" className="w-full mt-4" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center text-sm text-muted-foreground">
            Don't have an account? <span className="text-gold-400 ml-1 cursor-pointer hover:underline">Request Access</span>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-zinc-950 text-gold-400">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
