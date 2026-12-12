
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Destinations from "./pages/Destinations.jsx";
import DestinationDetails from "./pages/DestinationDetails.jsx";
import Packages from "./pages/Packages.jsx";
import Favorites from "./pages/Favorites.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import MyInquiries from "./pages/MyInquiries.jsx";
import NotFound from "./pages/NotFound.jsx";
import StudentTest from "./pages/StudentTest.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="destinations/:id" element={<DestinationDetails />} />
        <Route path="packages" element={<Packages />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="my-inquiries" element={<MyInquiries />} />
        <Route path="student-test" element={<StudentTest />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
