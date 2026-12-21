import "@/App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import CaseStudies from "@/pages/CaseStudies";
import CaseStudy from "@/pages/CaseStudy";
import Services from "@/pages/Services";
import IntegrationQA from "@/pages/IntegrationQA";
import EngineeringMap from "@/pages/EngineeringMap";
import CIEvidence from "@/pages/CIEvidence";
import Journal from "@/pages/Journal";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const Layout = () => (
  <div className="App grain relative overflow-x-clip">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">К содержимому</a>
    <SmoothScroll />
    <Nav />
    <main id="main"><Outlet /></main>
    <Footer />
    <Toaster position="bottom-right" richColors />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="case-studies/:slug" element={<CaseStudy />} />
          <Route path="services" element={<Services />} />
          <Route path="integration-qa" element={<IntegrationQA />} />
          <Route path="engineering-map" element={<EngineeringMap />} />
          <Route path="ci-evidence" element={<CIEvidence />} />
          <Route path="journal" element={<Journal />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
