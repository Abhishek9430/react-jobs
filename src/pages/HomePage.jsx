import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import JobListings from "../components/JobListings";
import ViewAllJobs from "../components/ViewAllJobs";
const HomePage = () => {
  return (
    <>
      <Hero
        title="My first react website"
        subtitle="first time reacting"
      ></Hero>

      {/* <!-- Developers and Employers --> */}
      <HomeCards />

      {/* <!-- Browse Jobs --> */}
      <JobListings isHome={true} />

      {/* <!-- View all Jobs --> */}
      <ViewAllJobs />
    </>
  );
};
export default HomePage;
