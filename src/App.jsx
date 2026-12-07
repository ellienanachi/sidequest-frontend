import { useEffect, useState } from "react";
import Layout from "./components/Sanchez/common/Layout.jsx";
import NotFound from "./components/Sanchez/common/NotFound.jsx";
import Messages from "./pages/Sanchez/Messages.jsx";

function pickPage(route) {
  if (route === "#/messages") return <Messages />;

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
