import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import Details from "./components/Details";
import Intro from "./components/Intro";
import Projects from "./components/Projects";
import Bloq from "./components/Blog/Blog";
import ApplicationForm from "./components/ApplicationForm/ApplicationForm";

const Home = () => {
  return (
    <main className="space-y-15">
      <Hero />
      <Statistics />
      <Details />
      <Intro />
      <Projects />
      <Bloq />
      <ApplicationForm />
    </main>
  )
}

export default Home