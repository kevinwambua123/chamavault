import Nav from "../components/Nav";
import Footer from "../components/Footer";
function Layout({children}) {
  return (
    <div className="flex flex-col h-screen  space place-self-center">
      <Nav />
      {children}
      <Footer />
    </div>
  );
}
export default Layout;
