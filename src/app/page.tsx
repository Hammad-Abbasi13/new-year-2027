import Link from "next/link";

export default function Home() {
  return <main className="home-shell">
    <div className="stars" aria-hidden="true" />
    <p className="eyebrow">A NEW CHAPTER BEGINS</p>
    <h1>Welcome to<br /><span>2027</span></h1>
    <p className="intro">A little sparkle, a little hope, and a whole lot of good wishes.</p>
    <div className="home-actions">
      <Link className="gold-button" href="/wish?to=My%20Friend&from=Hammad">Open a greeting</Link>
      <Link className="quiet-link" href="/create">Create your own wish ↗</Link>
    </div>
    <p className="micro">MADE WITH CARE · NEW YEAR 2027</p>
  </main>;
}