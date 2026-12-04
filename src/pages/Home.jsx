import Header from "../components/Header";
import Hero from "../components/Hero";
import Brands from "../components/Brands";
import WhatIsChatGpt from "../components/WhatIsChatGpt";
import FutureHere from "../components/FutureHere";
import VrPerson from "../components/VrPerson";
import Registration from "../components/Registration";
import Blog from "../components/Blog";
import Footer from "../components/Footer";
import Copyright from "../components/Copyright";

const Home = () => {
  return (
    <>
      <section className="section header">
        <Header />
      </section>
      <section className="section hero_section">
        <Hero />
      </section>
      <section className="section brands_section">
        <Brands />
      </section>
      <section className="section what_is_chatgpt_section">
        <WhatIsChatGpt />
      </section>
      <section className="section future_here">
        <FutureHere />
      </section>
      <section className="section VR_person">
        <VrPerson />
      </section>
      <section className="section registration">
        <Registration />
      </section>
      <section className="section blog">
        <Blog />
      </section>
      <section className="sectionEnd">
        <Footer />
      </section>
      <section className="allRight">
        <Copyright />
      </section>
    </>
  );
};

export default Home;