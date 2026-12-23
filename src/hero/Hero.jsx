import './Hero.css'
import avatar from '../assets/avatar.svg'
import {Link} from 'react-router'
const Hero = () => {
    return (
        <main className="principal">
            <div className='contenido__principal'>
                <h2 >I'm passionate about Web Development</h2>
                <p>I am a proactive individual, passionate <br />
                    about teamwork and eager to learn and <br />
                    apply the latest technologies to build <br />
                    innovative solutions.
                </p>
                <a href="#" className='login'><Link to="/login">Login</Link></a>
            </div>
            <figure className="hero__img">
                <img src={avatar} className='avatar__img' alt="avatar" />
            </figure>
        </main>
    )
}

export default Hero
