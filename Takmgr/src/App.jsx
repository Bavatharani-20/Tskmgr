import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";

function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <Dashboard />
    </div>
  );
}

export default App;
