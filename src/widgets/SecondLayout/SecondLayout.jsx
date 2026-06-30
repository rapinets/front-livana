import { Outlet } from "react-router";
import Header from "./ui/Header";

function SecondLayout() {
  return (
    <div className="wrapper">
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
}

export default SecondLayout;
