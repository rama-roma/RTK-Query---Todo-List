import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layout'
import Home from './pages/home'
import AsyncTodo from './pages/asyncTodo'
import AsyncTodos from './pages/asyncTodos'
import InfoTodo from './pages/infoTodo'
import InfoTodos from './pages/infoTodos'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>} />
            <Route path='/home' element={<Home/>} />
            <Route path='/todo' element={<AsyncTodo/>} />
            <Route path='todos' element={<AsyncTodos/>} />

            <Route path='/infoTodo/:id' element={<InfoTodo/>} />
            <Route path='/infoTodos/:id' element={<InfoTodos/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App