import { Outlet } from "react-router";
import Header from "./ui/Header";
import Footer from "./ui/Footer";

function MainLayout() {
  return (
    <div className="wrapper">
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-(--dark-primary)">
        <Footer />
      </footer>
    </div>
  );
}

export default MainLayout;
