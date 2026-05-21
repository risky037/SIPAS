import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./views/Dashboard";
import SuratMasuk from "./views/SuratMasuk";
import SuratKeluar from "./views/SuratKeluar";
import DisposisiList from "./views/DisposisiList";
import ArsipDigital from "./views/ArsipDigital";

function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard />;
      case "masuk":
        return <SuratMasuk />;
      case "keluar":
        return <SuratKeluar />;
      case "disposisi":
        return <DisposisiList />;
      case "arsip":
        return <ArsipDigital />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar setPage={setPage} />
      <div className="main">
        <Navbar />
        <div className="content">{renderPage()}</div>
      </div>
    </div>
  );
}

export default App;