import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Services from "../pages/Services";
import Projects from "../pages/Projects";
import ProjectDetail from "../pages/ProjectDetail";
import ScrollToTop from "../components/ScrollToTop";


function AppRoutes(){

return (

<BrowserRouter>

<ScrollToTop />

<Routes>


<Route path="/" element={
<Layout>
<Home/>
</Layout>
}/>


<Route path="/about" element={
<Layout>
<About/>
</Layout>
}/>


<Route path="/contact" element={
<Layout>
<Contact/>
</Layout>
}/>


<Route path="/services" element={
<Layout>
<Services/>
</Layout>
}/>


<Route path="/projects" element={
<Layout>
<Projects/>
</Layout>
}/>


<Route path="/projects/:slug" element={
<ProjectDetail/>
}/>


</Routes>

</BrowserRouter>

)

}

export default AppRoutes;