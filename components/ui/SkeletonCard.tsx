"use client";

import * as React from "react";

const baseSkeleton =
  "animate-pulse rounded-xl bg-slate-800/60";

export function BlogCardSkeleton(): JSX.Element {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
      <div className={`${baseSkeleton} h-[150px] w-full bg-gradient-to-br from-slate-800 to-slate-700`} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="h-4 w-24 rounded-full bg-slate-800/80" />
        <div className="h-5 w-3/4 rounded-full bg-slate-800/80" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded-full bg-slate-800/70" />
          <div className="h-3 w-5/6 rounded-full bg-slate-800/70" />
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-3">
          <div className="h-3 w-24 rounded-full bg-slate-800/70" />
          <div className="h-8 w-24 rounded-full bg-slate-800/80" />
        </div>
      </div>
    </div>
  );
}

export function ProjectCardSkeleton(): JSX.Element {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
      <div className={`${baseSkeleton} h-[120px] w-full bg-gradient-to-br from-slate-800 to-slate-700`} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="h-4 w-20 rounded-full bg-slate-800/80" />
        <div className="h-5 w-3/4 rounded-full bg-slate-800/80" />
        <div className="h-3 w-full rounded-full bg-slate-800/70" />
        <div className="flex gap-2 pt-2">
          <div className="h-3 w-16 rounded-full bg-slate-800/70" />
          <div className="h-3 w-16 rounded-full bg-slate-800/70" />
        </div>
        <div className="mt-auto flex gap-2 pt-2">
          <div className="h-8 flex-1 rounded-lg bg-slate-800/80" />
          <div className="h-8 flex-1 rounded-lg bg-slate-800/80" />
        </div>
      </div>
    </div>
  );
}

export function TestimonialCardSkeleton(): JSX.Element {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
      <div className="flex items-center gap-3">
        <div className={`${baseSkeleton} h-10 w-10 rounded-full`} />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded-full bg-slate-800/80" />
          <div className="h-3 w-40 rounded-full bg-slate-800/70" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded-full bg-slate-800/70" />
        <div className="h-3 w-5/6 rounded-full bg-slate-800/70" />
        <div className="h-3 w-4/6 rounded-full bg-slate-800/70" />
      </div>
      <div className="mt-auto h-3 w-32 rounded-full bg-slate-800/80" />
    </div>
  );
}

