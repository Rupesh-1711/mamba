import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import BookingForm from "@/components/BookingForm";
import MotionObserver from "@/components/MotionObserver";
import {
  Hero,
  About,
  Services,
  Artist,
  Standards,
  Process,
  Piercing,
  Reviews,
  AftercareSummary,
  AftercareGuide,
  BookIntro,
  Contact,
  Footer,
  StickyCta,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Artist />
        <Standards />
        <Process />
        <Piercing />
        <Reviews />
        <AftercareSummary />
        <AftercareGuide />
        <section id="book" className="section book" aria-labelledby="book-title">
          <BookIntro />
          <div className="container">
            <BookingForm />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <StickyCta />
      <MotionObserver />
    </>
  );
}
