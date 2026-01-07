import { Contact, Hero, Portfolio, Resume, Service } from "../utils/Router";

export const Home = () => {
  return (
    <>
      <Hero />
      <Service />
      <Portfolio />
      <Resume />
      <Contact />
    </>
  );
};
