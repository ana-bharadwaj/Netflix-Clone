import Home from './pages/Home/Home'
import {Routes, Route} from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import SearchPage from './pages/Search/SearchPage'
import MyList from './pages/MyList/MyList'

const App = () => {
  return( <div>
    <Routes>
      <Route path="/" element ={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/player/:id" element={<Player/>}/>
      <Route path='/search' element={<SearchPage />} />
      <Route path='/mylist' element={<MyList />} />

    </Routes>
    </div>)
}

export default App
