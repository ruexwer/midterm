import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import PostPage from "./pages/PostPage"
import UserPostsPage from "./pages/UserPostsPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/post/:id" element={<PostPage />} />
        <Route path="/user/:userId" element={<UserPostsPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App