import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <main className="">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
