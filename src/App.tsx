import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import DemandGeneration from "./pages/DemandGeneration.tsx";
import CaseStudies from "./pages/CaseStudies.tsx";
import Careers from "./pages/Careers.tsx";
import About from "./pages/About.tsx";
import ITFirms from "./pages/ITFirms.tsx";
import Blog from "./pages/Blog.tsx";
import BuyingIntentPost from "./pages/BuyingIntentPost.tsx";
import QuietProposalPost from "./pages/QuietProposalPost.tsx";
import FirstAutomationPost from "./pages/FirstAutomationPost.tsx";
import AccountIntentStudy from "./pages/AccountIntentStudy.tsx";
import WhyChooseUs from "./pages/WhyChooseUs.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/solutions/revenue-engine" element={<Navigate to="/#solutions" replace />} />
          <Route path="/solutions/demand-generation" element={<DemandGeneration />} />
          <Route path="/it-firms" element={<ITFirms />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/account-intent-agent" element={<AccountIntentStudy />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/which-accounts-to-call-first" element={<BuyingIntentPost />} />
          <Route path="/blog/when-a-proposal-goes-quiet" element={<QuietProposalPost />} />
          <Route path="/blog/what-to-automate-first" element={<FirstAutomationPost />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
