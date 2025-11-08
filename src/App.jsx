import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import AboutMe from "./pages/AboutMe/AboutMe";
import Services from "./pages/Services/Services";
import Blog from "./pages/Blog/Blog";
import ContactMe from "./pages/ContactMe/ContactMe";
import Admin from "./pages/Admin/Admin";
import Error from "./pages/Error/Error";
import Nav from "./components/Nav/Nav";
import { ToastContainer } from "react-toastify";
import Login from "./pages/Login/Login";
import { useContext } from "react";
import { MyContext } from "./Context";
import "react-toastify/dist/ReactToastify.css";
import Create from "./pages/Create/Create";
import Change from "./pages/Change/Change";

const App = () => {
  const { isAdmin } = useContext(MyContext);

  return (
    <>
      <Nav />
      <ToastContainer />

      <Routes>
        {isAdmin && <Route path="/Admin" element={<Admin />} />}
        <Route path="/" element={<Home />} />
        <Route path="/AboutMe" element={<AboutMe />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/ContactMe" element={<ContactMe />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Create" element={<Create />} />
        <Route path="/Change/:id" element={<Change />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default App;
