// Hidden for now (client wants only Security and FAQ below the intro). Uncomment to bring back.
// import ActOnAnswers from "./ActOnAnswers";
// import AnswersSection from "./AnswersSection";
import BookDemo from "./BookDemo";
// import ConnectionsSync from "./ConnectionsSync";
import Faq from "./Faq";
import Hero from "./Hero";
// import HowItAnswers from "./HowItAnswers";
// import HowOnboardingWorks from "./HowOnboardingWorks";
import Security from "./Security";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
// import Stats from "./Stats";
// import WhatYouCanAsk from "./WhatYouCanAsk";
// import Workspaces from "./Workspaces";

// The marketing home page, top to bottom. Copy lives in ./content.jsx.
export default function HomePage() {
  return (
    <main className="min-h-screen pb-6">
      <SiteHeader />
      <Hero />
      {/* <Stats />
      <HowOnboardingWorks />
      <AnswersSection />
      <WhatYouCanAsk />
      <HowItAnswers />
      <ConnectionsSync />
      <ActOnAnswers /> */}
      <Security />
      {/* <Workspaces /> */}
      <Faq />
      {/* Kept: "Check a Demo" and the voice command scroll to this form (#demo). */}
      <BookDemo />
      <SiteFooter />
    </main>
  );
}
