import { Link } from 'react-router-dom'
import Bears from '../assets/bears.jpg'

export default function Navbar() {
  return (
    <nav className='row white navbar_box'>
      <div className='col-12 white'>
        <div id='nav_bar' className='white navbar navbar-expand-md'>
          <div className='container-fluid nav_wrapper white'>
            <Link to='/' className='navbar-brand white'>
              <img
                className='family of bears white'
                alt='Mama bear and her cubs walking'
                src={Bears}
                width='202'
                height='50'
              />
            </Link>
            <div className='pb-1 nav-title-cw'>
              <Link to='/' className='navbar-brand white'>
                Code Warrior
              </Link>
            </div>
            {/* <button
              className='navbar-toggler white'
              type='button'
              data-bs-toggle='collapse'
              data-bs-target='#navbarSupportedContent'
              aria-controls='navbarSupportedContent'
              aria-expanded='false'
              aria-label='Toggle navigation'
            >
              <span className='navbar-toggler-icon'></span>
            </button>*/}
            <div
              className='collapse navbar-collapse white'
              id='navbarSupportedContent'
            >
              <ul className='navbar-nav me-auto mb-lg-0 white'>
                <Link to='/' className='me-3 white'>
                  Home
                </Link>
                {/* <Link to='/about' className='white'>
                  About
                </Link> */}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
