import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Services from "./pages/Services";

function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main>
          <Services />
        </main>
      </div>
    </div>
  );
}

export default App;