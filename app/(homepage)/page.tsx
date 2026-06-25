import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import Details from "./components/Details";
import Intro from "./components/Intro";
import Projects from "./components/Projects";
import Bloq from "./components/Blog/Blog";

const Home = () => {
  return (
    <main className="space-y-15">
      <Hero />
      <Statistics />
      <Details />
      <Intro />
      <Projects />
      <Bloq />
    </main>
  )
}

export default Home