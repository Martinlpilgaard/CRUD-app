import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage";
import NavBar from "./components/Navbar";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <main className="app">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </main>
  );
}

export default App;
