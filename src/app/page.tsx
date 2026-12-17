import { profile } from "@/content/profile";

// Placeholder until the home page sections are built (roadmap step 2).
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-3 opacity-70">{profile.headline}</p>
    </main>
  );
}
