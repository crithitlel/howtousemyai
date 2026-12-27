import Link from "next/link";
import HomeFX from "./components/HomeFX";
import HeroSearch from "./components/HeroSearch";
import Directory from "./components/Directory";
import PinnedStrip from "./components/PinnedStrip";
import Sky from "./components/v3/Sky";
import Navigation from "./components/v3/Navigation";


export default function Home() {
  return (
    <div className="v2-root orbit">
      <HomeFX />
      <Navigation />
      <main className="orbit-stage" id="home">
        <Sky />
        <div className="orbit-focus">
          <h1 className="sr-only">Find the right AI for your task</h1>
          <div className="orbit-sphere" aria-hidden="true" />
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
