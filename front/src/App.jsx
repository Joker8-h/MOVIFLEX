import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Componentes del Layout y Bitácoras
import NavbarComponent from './components/NavbarComponent';
import BitacoraSoporteList from './components/BitacoraSoporteList';
import BitacoraSoporteCreate from './components/BitacoraSoporteCreate';
import BitacoraSoporteEdit from './components/BitacoraSoporteEdit';

// Nuevos Componentes de Autenticación
import Home from './components/Home'; // Lo usaremos para la ruta principal
import Login from './components/Login';
import Register from './components/Register';

function App() {
  return (
    <Router>
      <NavbarComponent />
      <div className="App-content"> 
        <Routes>
          {/* RUTA PRINCIPAL (HOME) */}
          <Route path="/" element={<Home />} /> 
          
          {/* RUTAS DE AUTENTICACIÓN */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* RUTAS DE BITÁCORAS */}
          <Route path="/bitacoras" element={<BitacoraSoporteList />} />
          <Route path="/bitacoras/crear" element={<BitacoraSoporteCreate />} />
          <Route path="/bitacoras/editar/:id" element={<BitacoraSoporteEdit />} />
          
          {/* 404 Catcher */}
          <Route path="*" element={<h2 className="text-center mt-5">404 - Página no encontrada</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;