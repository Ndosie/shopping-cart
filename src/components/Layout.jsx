import Navbar from "./Navbar";
import Loading from "./Loading";
import { Outlet, useNavigation } from "react-router-dom";
export default function Layout() {
  const navigation = useNavigation();
  return (
    <div>
      <Navbar />
      {navigation.state === "loading" && <Loading />}
      <Outlet />
    </div>
  );
}
