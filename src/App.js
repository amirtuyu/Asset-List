import { useRoutes } from "react-router-dom";
import EntryForm from "./Pages/EntryForm/EntryForm";
import AssetList from "./Pages/AssetList/AssetList";
import { path } from "framer-motion/client";
import EditAsset from "./Pages/EditAsset/EditAsset";
function App() {
  const routes = [
    { path: "/", element: <AssetList /> },
    { path: "/EntryForm", element: <EntryForm /> },
    { path: "/EditAsset/:IdAsset", element: <EditAsset /> },
  ];
  const Rout = useRoutes(routes);
  return Rout;
}
export default App;
