import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import UsersList from "./pages/UserList";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home name="John" />} />
        <Route path="/users" element={<UsersList users={[{ id: 1, name: "John" }, { id: 2, name: "Jane" }, { id: 3, name: "Jim" }]} />} />
      </Routes>
    </Router>
  );
}

export default App;