import { useSelector } from 'react-redux'
import TreeAccordion from '../components/TreeAccordion'

const Home = () => {
  const { items } = useSelector((state) => state.items)

  return (
    <div className='container'>
      <div className='row  home_wrapper'>
        <h1 className='psw_title'>The Path of a Spiritual Warrior</h1>
        <div className='col-sm-12 col-md-8 pt-2'>
          <TreeAccordion data={items || []} />
        </div>
      </div>
    </div>
  )
}
export default Home
