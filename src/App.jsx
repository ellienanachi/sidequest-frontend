import { useEffect, useState } from "react";
import Layout from "./components/Sanchez/common/Layout.jsx";
import NotFound from "./components/Sanchez/common/NotFound.jsx";
import Messages from "./pages/Sanchez/Messages.jsx";

//DelaCruz Pages
import Home from "./pages/DelaCruz/Home.jsx";

function pickPage(route) {
  if (route === "#/messages") return <Messages />;
  else if (route === "#/home") return <Home />

  return <NotFound />;
}

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    function handleHashChange() {
      setHash(window.location.hash);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const route = hash === "" ? "#/messages" : hash;

  return <Layout hash={route}>{pickPage(route)}</Layout>;
}

export default App;
