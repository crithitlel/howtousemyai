import Link from "next/link";
import HomeFX from "./components/HomeFX";
import HeroSearch from "./components/HeroSearch";
import Directory from "./components/Directory";
import PinnedStrip from "./components/PinnedStrip";
import NeuralScene from "./components/v3/NeuralScene";
import Navigation from "./components/v3/Navigation";


export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="v2-root orbit">
      <HomeFX />
      <Navigation />
      <main className="orbit-stage" id="home">
        <NeuralScene />
        <div className="orbit-focus">
          <div className="orbit-sphere" aria-hidden="true" />
          <h1>What do you want to do?</h1>
          <p className="orbit-value">Find the right AI tools for any task.</p>
          <HeroSearch orbit />
          <nav className="orbit-actions" aria-label="Example tasks">
            {["Write a script", "Build an app", "Edit a photo"].map((task) => (
              <Link
                key={task}
                href={"/recommend?q=" + encodeURIComponent(task)}
              >
                {task}
              </Link>
            ))}
          </nav>
          <PinnedStrip />
        </div>
      </main>
      <Directory textures={false} />
    </div>
  );
}
