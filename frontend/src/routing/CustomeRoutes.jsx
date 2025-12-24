import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../mainlayout/MainLayout";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Services from "../pages/services/Services";
import Careers from "../pages/careers/Careers";
import OurTeam from "../pages/ourteam/OurTeam";
import Portfolio from "../pages/portfolio/Portfolio";
import Blog from "../pages/blog/Blog";
import Gallery from "../pages/gallery/Gallery";
import Contact from "../app/auth/Contact";
import Ourteam from "../section/_ourteam/Ourteam";
import ServiceDetail from "../components/ServiceDetail";
import BlogDetails from "../section/_blog/BlogDetails";

const CustomeRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceName" element={<ServiceDetail />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
};

export default CustomeRoutes;
