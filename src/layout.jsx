import { Link, Outlet } from 'react-router'
import Button1 from './components/button1'

const Layout = () => {
  return (
    <>
      <header className='max-w-[1400px] m-auto p-4'>
        <nav className='flex items-center justify-center gap-[10px]'>
            <Link to='/home'>
              <Button1 text="Home" />
            </Link>
            <Link to='/todo'>
              <Button1 text="Category" />
            </Link>
            <Link to='/todos'>
              <Button1 text="Todos" />
            </Link>
        </nav>
      </header>
      <main className='max-w-[1400px] m-auto p-4'>
        <Outlet/>
      </main>
    </>
  )
}

export default Layout