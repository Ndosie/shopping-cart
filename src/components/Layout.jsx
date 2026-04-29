import Navbar from "./Navbar";
import Loading from "./Loading";
import { Outlet, useNavigation } from "react-router-dom";
export default function Layout() {
  const navigation = useNavigation();
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        {navigation.state === "loading" ? <Loading /> : <Outlet />}
      </div>
    </div>
  );
}
