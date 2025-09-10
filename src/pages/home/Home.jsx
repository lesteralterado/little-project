import './Home.css'
import Topbar from '../../Components/topbar/Topbar'
import Sidebar from '../../Components/sidebar/sidebar'
import Feed from '../../Components/feed/feed'
import Rightbar from '../../Components/rightbar/rightbar'

export default function Home() {
  return (
    <>
      <Topbar />
      <div className='homeContainer'>
        <Sidebar />
        <Feed />
        <Rightbar />
      </div>
      
    </>
  )
}
