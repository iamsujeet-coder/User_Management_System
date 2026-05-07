import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import UserListPage from "./pages/UserListPage";
import UserFormPage from "./pages/UserFormPage";
import UserDetailsPage from "./pages/UserDetailsPage";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<UserListPage />} />
        <Route path="/users/new" element={<UserFormPage />} />
        <Route path="/users/:id/edit" element={<UserFormPage />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
