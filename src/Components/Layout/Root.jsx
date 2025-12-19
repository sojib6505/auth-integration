import { Outlet } from "react-router";
import Navbar from "../Header/Navbar";


export default function Root() {
  return (
    <>
      <Navbar />
      <Outlet/>
    </>
  )
}
