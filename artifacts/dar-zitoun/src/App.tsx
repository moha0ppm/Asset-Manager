import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Menu } from "@/components/sections/Menu";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-[100dvh] flex flex-col bg-background font-sans">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Menu />
          <Contact />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default App;