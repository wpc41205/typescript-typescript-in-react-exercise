// App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import UsersList from "./pages/UserList";

function App() {
  const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Jim" },
  ];

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home name="John" />} />
        <Route path="/users" element={<UsersList users={users} />} />
      </Routes>
    </Router>
  );
}

export default App;
