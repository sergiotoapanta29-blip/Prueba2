import './Auth.css'
import {Link} from 'react-router'
import login from '../assets/Login.jpg'
const Login = () => {
    return (
        <main className='login_form'>
            <figure className='img_login'>
                <img src={login} className='imagen__login' alt="login__i" />
            </figure>
        <div className="formulario">
            <h2>WELCOME</h2>
            <form className="formulario">
                <input type="text" placeholder='Email'/>
                <input type="password" placeholder='Contraseña'/>
                <a href="#"><Link to="/">Regresar</Link></a>
            </form>
        </div>
        </main>
    )
}

export default Login
