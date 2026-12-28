"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { scoresToOrbData } from "@/lib/quiz/orb-mapping";
import AssessmentLimitations from "@/components/AssessmentLimitations";

const RadarProfile = dynamic(
  () => import("@/components/quiz/RadarProfile"),
  {
    ssr: false,
    loading: () => <div className="h-[350px] flex items-center justify-center text-white/40 text-sm">Loading chart...</div>,
  }
);

const PersonalityOrb = dynamic(
  () => import("@/components/PersonalityOrb"),
  {
    ssr: false,
    loading: () => <div className="h-[300px] flex items-center justify-center text-white/40 text-sm">Generating orb...</div>,
  }
);

interface AxisResult {
  axis: string;
  name: string;
  summary: string;
  score: number;
  label: string;
  highLabel: string;
  lowLabel: string;
}

interface SharedResult {
  score: number;
  label: string;
  explanation: string;
  scores: Record<string, number> | null;
  axisResults: AxisResult[] | null;
}

function ShareContent() {
  const searchParams = useSearchParams();
  const [result, setResult] = useState<SharedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = searchParams.get("t");
    const isLegacy = !token && (searchParams.has("data") || searchParams.has("sig"));

    if (!token && !isLegacy) {
      setError("This link is incomplete. Check that you copied the whole link.");
      setLoading(false);
      return;
    }

    const query = token
      ? `t=${encodeURIComponent(token)}`
      : "data=legacy";

    fetch(`/quiz/api/share-verify?${query}`, { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 410) {
          throw new Error(
            "This link uses an older format that is no longer supported. Ask the person who shared it to send a new link."
          );
        }
        if (res.status === 404) {
          throw new Error(
            "This result is no longer shared. The person who shared it may have turned sharing off or deleted the result."
          );
        }
        if (!res.ok) {
          throw new Error("This shared result is temporarily unavailable. Please try again later.");
        }
        return res.json();
      })
      .then((data) => {
        setResult(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-white/70">Loading shared result...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="text-3xl font-bold text-white">Link Not Available</h1>
        <p className="mt-4 text-white/60">{error}</p>
        <a
          href="/quiz"
          className="mt-8 block w-full rounded-xl bg-white/90 px-4 py-4 text-center text-sm font-bold text-black transition-all hover:bg-white"
        >
          Take Your Own Quiz
        </a>
      </div>
    );
  }

  if (!result) return null;

  const orbData = result.scores ? scoresToOrbData(result.scores) : null;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wide text-white/80">
          Shared Result
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">
          {result.axisResults ? "Personality Graph" : "Empathy Spectrum"}
        </h1>
      </div>

      <div className="mt-6"><AssessmentLimitations /></div>

      {orbData && (
        <div className="mt-8 flex justify-center">
          <PersonalityOrb data={orbData} size={280} />
        </div>
      )}

      {result.axisResults && (
        <div className="mt-8 rounded-xl bg-white/80 backdrop-blur-sm p-4 shadow-sm">
          <RadarProfile data={result.axisResults} />
        </div>
      )}

      {!result.axisResults && (
        <div className="mt-8 rounded-xl bg-white/5 border border-white/10 p-6 text-center">
          <div className="text-7xl font-bold text-white">{result.score}</div>
          <div className="mt-2 text-2xl font-bold text-white/90">
            {result.label}
          </div>
        </div>
      )}

      {result.axisResults && (
        <div className="mt-6 flex flex-col gap-3">
          {result.axisResults.map((ar) => (
            <div key={ar.axis} className="rounded-xl bg-white/80 backdrop-blur-sm p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-foreground/80">{ar.name}</span>
                <span className="text-sm text-foreground/50">{ar.score}</span>
              </div>
              <p className="-mt-1 mb-2 text-sm text-foreground/60">{ar.summary}</p>
              <div className="relative h-1.5 rounded-full bg-foreground/10">
                <div
                  className="absolute top-0 left-0 h-full rounded-full bg-foreground/40 transition-all duration-500"
                  style={{ width: `${((ar.score - 1) / 9) * 100}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-foreground/40">
                <span>{ar.lowLabel}</span>
                <span>{ar.highLabel}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Older results have an Empathy score only, so they keep its description. */}
      {!result.axisResults && (
        <div className="mt-8 rounded-xl bg-black/30 border border-white/10 p-5 text-white/95 leading-relaxed">
          <p>{result.explanation}</p>
        </div>
      )}

      <a
        href="/quiz"
        className="mt-8 block w-full rounded-xl bg-white/90 px-4 py-4 text-center text-sm font-bold text-black transition-all hover:bg-white"
      >
        Take Your Own Quiz
      </a>
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-lg text-white/70">Loading...</p>
        </div>
      }
    >
      <ShareContent />
    </Suspense>
  );
}
