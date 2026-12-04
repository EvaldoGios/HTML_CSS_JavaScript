import CadastroNomes from './components/CadastroNomes/CadastroNomes.jsx'
import CadastroObjetos from './components/CadastroObjetos/CadastroObjetos.jsx'
import ListaUsuarios from './components/ListaUsuarios/ListaUsuarios.jsx'
import UsuarioGitHub from './components/UsuarioGithub/UsuarioGitHub.jsx'

function App() {
  return (
    <div>
      <CadastroNomes />
      <CadastroObjetos />
      <ListaUsuarios />
      <UsuarioGitHub />
    </div>
  )
}

export default App