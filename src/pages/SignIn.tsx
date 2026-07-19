import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Loader2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

const inputClass =
  "w-full bg-surface/60 border border-white/15 focus:border-amber outline-none px-4 py-3 text-sm font-inter text-white placeholder:text-white/35 transition";

export default function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate("/browse");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Welcome Back"
      title="Sign In"
      subtitle="Pick up right where you left off — your listings and matches are waiting."
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
            placeholder="••••••••"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        {error && <p className="text-coral text-sm font-inter">{error}</p>}

        <div className="flex items-center justify-between text-sm font-inter">
          <label className="flex items-center gap-2 text-white/60 cursor-pointer">
            <input type="checkbox" className="accent-amber w-3.5 h-3.5" />
            Remember me
          </label>
          <a href="#" className="text-white/50 hover:text-white transition text-xs">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-6 py-3.5 text-xs tracking-widest uppercase font-inter text-white transition mt-2"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              Sign In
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
        New to SwapBros?{" "}
        <Link to="/sign-up" className="text-amber hover:text-white transition font-medium">
          Join the Swap
        </Link>
      </p>
    </AuthLayout>
  );
}
