import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './assets/components/HomePage';
import Home from './assets/components/Home';
import Create from './assets/components/crud/Create';
import Read from './assets/components/crud/Read';
import Update from './assets/components/crud/Update';
import CreatePost from './assets/components/crud/CreatePost';
import CreateComment from './assets/components/crud/CreateComment';
import ReadPost from './assets/components/crud/ReadPost';
import ReadComment from './assets/components/crud/ReadComment';
import UpdatePost from './assets/components/crud/UpdatePost';
import UpdateComment from './assets/components/crud/UpdateComment';
import Posts from './assets/components/Posts';
import Comments from './assets/components/Comments';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/read/:id" element={<Read />} />
          <Route path="/update/:id" element={<Update />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/create-comment" element={<CreateComment />} />
          <Route path="/read-post/:id" element={<ReadPost />} />
          <Route path="/read-comment/:id" element={<ReadComment />} />
          <Route path="/update-post/:id" element={<UpdatePost />} />
          <Route path="/update-comment/:id" element={<UpdateComment />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;