import './App.css';
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Landingpage from './Landing page/Landingpage';
import RegisterPage from './Components/RegisterPage';
import LoginPage from './Components/LoginPage';
import ProtectedRoute from './Components/ProtectedRoute';
import Dashboard from './Components/Dashboard';
import ProfilePage from './Components/ProfilePage';
import MergedSupplyPosts from './Components/MergedSupplyPosts';
import AllSupplyPosts from './Components/AllSupplyPosts';
import MergedDemandPosts from './Components/MergedDemandPosts';
import AllDemandPosts from './Components/AllDemandPosts';
import AllPostsDashboard from './Components/AllPostsDashboard';
import SearchPage from './Components/SearchPage';

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>} >
          <Route path='profile' element={<ProfilePage />} />
          <Route path='supply' element={<MergedSupplyPosts/> } />
          <Route path='all-posts' element={<AllSupplyPosts/>} />
          <Route path='demand' element={<MergedDemandPosts/>} />
          <Route path='all-demand-posts' element={<AllDemandPosts />} />  
          <Route path="all-posts-view" element={<AllPostsDashboard/>} />
          <Route path="search" element={<SearchPage />} />
          {/* <Route path='supply' element={<CreateSupplyPost />} /> */}
          {/* <Route path="my-supply-posts" element={<MySupplyPosts />} /> */}
        </Route>
        </Route>
      </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
