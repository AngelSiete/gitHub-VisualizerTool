import { useState } from "react";
import SearchForm from "./components/form/searchForm";
import UserProfile from "./components/user/UserPRofile";

const App = () => {
  const [userName, setUserName] = useState("AngelSiete");
  return (
    <main className="mx-auto max-w-6xl px-8 py-20">
      <SearchForm userName={userName} setUserName={setUserName} />
      <UserProfile username={userName} />
    </main>
  );
};
export default App;
