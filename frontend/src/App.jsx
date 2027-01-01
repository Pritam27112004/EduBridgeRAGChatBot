import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import LearningApproach from "./components/LearningApproach";
import CareerSupport from "./components/CareerSupport";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AlbertChatbot from "./components/AlbertChatbot";
import AuthModal from "./components/AuthModal";

export default function App() {
  const [authMode, setAuthMode] = useState(null);
  const [isAlbertOpen, setIsAlbertOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState(null);

  const handleOpenAlbert = useCallback((prompt = null) => {
    setIsAlbertOpen(true);
    if (prompt) {
      setQueuedPrompt(prompt);
    }
  }, []);

  const handleConsumeQueuedPrompt = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenAuth={setAuthMode} />

      <main>
        <Hero onOpenAuth={setAuthMode} onOpenAlbert={handleOpenAlbert} />
        <Courses onAskAlbert={handleOpenAlbert} />
        <WhyChooseUs />
        <LearningApproach />
        <CareerSupport />
        <Testimonials />
        <FAQ onOpenAlbert={handleOpenAlbert} />
        <Contact />
      </main>

      <Footer />

      <AlbertChatbot
        isOpen={isAlbertOpen}
        onOpen={() => setIsAlbertOpen(true)}
        onClose={() => setIsAlbertOpen(false)}
        queuedPrompt={queuedPrompt}
        onConsumeQueuedPrompt={handleConsumeQueuedPrompt}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}
