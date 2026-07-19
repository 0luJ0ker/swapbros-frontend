import { useState, type FormEvent } from "react";
import { Loader2, X } from "lucide-react";
import { api } from "../lib/api";
import {
  GENERATIONS_BY_PLATFORM,
  GENERATION_LABEL,
  GENRE_LABEL,
  type ConditionType,
  type GenerationType,
  type GenreType,
  type PlatformType,
} from "../lib/types";

const GENRES: GenreType[] = ["ACTION", "ADVENTURE", "RPG", "SPORTS", "RACING", "SHOOTER", "FIGHTING", "PUZZLE", "HORROR", "OTHER"];

export default function AddListingForm({
  onCreated,
  onCancel,
}: {
  onCreated: () => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState<PlatformType>("XBOX");
  const [generation, setGeneration] = useState<GenerationType>("XBOX_SERIES");
  const [genre, setGenre] = useState<GenreType>("ACTION");
  const [condition, setCondition] = useState<ConditionType>("MINT");
  const [wants, setWants] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handlePlatformChange(next: PlatformType) {
    setPlatform(next);
    setGeneration(GENERATIONS_BY_PLATFORM[next][GENERATIONS_BY_PLATFORM[next].length - 1]);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await api.post("/listings", { title, platform, generation, genre, condition, wants });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't create that listing.");
    } finally {
      setSubmitting(false);
    }
  }

  const selectClass =
    "bg-ink border border-white/15 focus:border-amber outline-none px-3 py-2.5 text-sm font-inter text-white transition";

  return (
    <form onSubmit={handleSubmit} className="border border-white/15 bg-surface/60 p-5 mb-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-inter text-xs tracking-widest uppercase text-white/50">New Listing</span>
        <button type="button" onClick={onCancel} aria-label="Cancel">
          <X className="w-4 h-4 text-white/40 hover:text-white transition" />
        </button>
      </div>

      <input
        type="text"
        placeholder="Game title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-ink border border-white/15 focus:border-amber outline-none px-3 py-2.5 text-sm font-inter text-white placeholder:text-white/35 transition"
      />

      <div className="flex gap-3 flex-wrap">
        <select value={platform} onChange={(e) => handlePlatformChange(e.target.value as PlatformType)} className={selectClass}>
          <option value="XBOX">Xbox</option>
          <option value="PLAYSTATION">PlayStation</option>
        </select>

        <select value={generation} onChange={(e) => setGeneration(e.target.value as GenerationType)} className={selectClass}>
          {GENERATIONS_BY_PLATFORM[platform].map((g) => (
            <option key={g} value={g}>
              {GENERATION_LABEL[g]}
            </option>
          ))}
        </select>

        <select value={genre} onChange={(e) => setGenre(e.target.value as GenreType)} className={selectClass}>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {GENRE_LABEL[g]}
            </option>
          ))}
        </select>

        <select value={condition} onChange={(e) => setCondition(e.target.value as ConditionType)} className={selectClass}>
          <option value="MINT">Mint</option>
          <option value="GOOD">Good</option>
          <option value="FAIR">Fair</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="What do you want in return?"
        required
        value={wants}
        onChange={(e) => setWants(e.target.value)}
        className="bg-ink border border-white/15 focus:border-amber outline-none px-3 py-2.5 text-sm font-inter text-white placeholder:text-white/35 transition"
      />

      {error && <p className="text-coral text-xs font-inter">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="self-start inline-flex items-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-5 py-2.5 text-xs tracking-widest uppercase font-inter text-white transition"
      >
        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "List It"}
      </button>
    </form>
  );
}
