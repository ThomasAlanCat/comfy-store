import { Outlet, useNavigation } from "react-router-dom";
import { Header, Navbar, Loading } from "../components";

const HomeLayout = () => {
  const navigation = useNavigation();
  const isPagingLoading = navigation.state === "loading";
  return (
    <>
      <Header />
      <Navbar />
      {isPagingLoading ? (
        <Loading />
      ) : (
        <section className="mx-auto max-w-6xl px-8 py-20">
          <Outlet />
        </section>
      )}
    </>
  );
};
export default HomeLayout;
