import loader from "../assets/images/loader.gif";
function Loader() {
  return (
    <div className="w-screen h-screen flex justify-center items-center fixed top-0 left-0 ">
      <img src={loader} />
    </div>
  );
}
export default Loader;