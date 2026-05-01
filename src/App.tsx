import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SoftBackdrop from "./components/SoftBackdrop";
import Footer from "./components/Footer";
import LenisScroll from "./components/lenis";
import { Routes, Route } from "react-router-dom";

import Generator from "./pages/Generator";
import Plans from "./pages/Plans";
import Community from "./pages/Community";
import Loading from "./pages/Loading";
import Result from "./pages/result";
import MyGnenerations from "./pages/MyGnenerations";

function App() {
  return (
    <>
      <SoftBackdrop />
      <LenisScroll />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/my-generations" element={<MyGnenerations />} />
        <Route path="/community" element={<Community />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/result/:projectId" element={<Result />} />
        <Home />
      </Routes>

      <Footer />
    </>
  );
}
export default App;
