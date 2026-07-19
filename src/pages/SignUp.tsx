import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Crown, Check, Loader2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";
import type { Plan } from "../lib/types";

const inputClass =
  "w-full bg-surface/60 border border-white/15 focus:border-amber outline-none px-4 py-3 text-sm font-inter text-white placeholder:text-white/35 transition";

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState<Plan>("FREE");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signUp(name, email, password, plan);
      navigate("/browse");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Join the Swap"
      title="Create Your Account"
      subtitle="Free to join — swaps don't cost a thing. You'll only ever pay for delivery."
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs font-inter tracking-wider uppercase text-white/50 mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Jordan Rivera"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-inter tracking-wider uppercase text-white/50 mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-inter tracking-wider uppercase text-white/50 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="At least 8 characters"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* ---------- PLAN PICKER ---------- */}
        <div>
          <label className="block text-xs font-inter tracking-wider uppercase text-white/50 mb-2">
            Choose Your Plan
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPlan("FREE")}
              className={`text-left border p-4 transition ${
                plan === "FREE" ? "border-amber bg-amber/5" : "border-white/15 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-podium text-white uppercase text-lg tracking-wide">Free</span>
                {plan === "FREE" && <Check className="w-4 h-4 text-amber" />}
              </div>
              <p className="text-white/50 text-xs font-inter mt-1">2 swaps / month</p>
            </button>

            <button
              type="button"
              onClick={() => setPlan("PREMIUM")}
              className={`text-left border p-4 transition ${
                plan === "PREMIUM" ? "border-amber bg-amber/5" : "border-white/15 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-podium text-white uppercase text-lg tracking-wide flex items-center gap-1.5">
                  Premium <Crown className="w-3.5 h-3.5 text-amber" />
                </span>
                {plan === "PREMIUM" && <Check className="w-4 h-4 text-amber" />}
              </div>
              <p className="text-white/50 text-xs font-inter mt-1">Unlimited swaps</p>
            </button>
          </div>
          <p className="text-white/35 text-xs font-inter mt-2">
            Both plans pay delivery only — no swap fees, ever. You can change this anytime.
          </p>
        </div>

        {error && <p className="text-coral text-sm font-inter">{error}</p>}

        <label className="flex items-start gap-2.5 text-sm font-inter text-white/60 cursor-pointer mt-1">
          <input type="checkbox" required className="accent-amber w-3.5 h-3.5 mt-0.5" />
          <span>
            I agree to the{" "}
            <a href="#" className="text-white/80 hover:text-white underline underline-offset-2">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-white/80 hover:text-white underline underline-offset-2">
              Community Guidelines
            </a>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-6 py-3.5 text-xs tracking-widest uppercase font-inter text-white transition mt-2"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              Create Account
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </form>

      <div className="flex items-center gap-3 my-7">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-white/30 text-xs font-inter uppercase tracking-widest">or</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <p className="text-center text-sm font-inter text-white/50">
        Already trading with us?{" "}
        <Link to="/sign-in" className="text-amber hover:text-white transition font-medium">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
