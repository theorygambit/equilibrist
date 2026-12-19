import { useEffect, useSyncExternalStore } from "react";
import { HomeScreen } from "./home/HomeScreen";
import { ReaderScreen } from "./reader/ReaderScreen";
import { router } from "./services/library";
import { TabBar } from "./shared/Tabs";
import { LibraryScreen } from "./library/LibraryScreen";

export default function App() {
  const route = useSyncExternalStore(router.subscribe, router.getSnapshot);

  useEffect(() => {
    if (route.name === "home") document.title = "Equilibrist | A reading companion for Theory Gambit";
  }, [route]);

  if (route.name === "reader") {
    return <ReaderScreen startKey={route.key} />;
  }
  if (route.name === "library") {
    return (
      <>
        <LibraryScreen />
        <TabBar active="contents" />
      </>
    );
  }
  return (
    <>
      <HomeScreen />
      <TabBar active="home" />
    </>
  );
}
