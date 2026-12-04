import{Link,NavLink} from 'react-router-dom'
import './styles.css'

export default function cabecalho() {
    return(
        <header>
            <Link to= '/'>gestão senai</Link>
        
        <nav>
            <NavLink to='/cadastrar'>cadastrar</NavLink>
            <NavLink to='/clientes'>clientes</NavLink>
        </nav>
        </header>
    )
}