import { profile } from "@/content/profile";

// Placeholder until the home page sections are built (roadmap step 2).
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="font-serif text-display font-semibold">{profile.name}</h1>
      <p className="mt-3 text-body text-muted">{profile.headline}</p>
    </main>
  );
}
