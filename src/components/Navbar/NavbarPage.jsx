import styles from "../../styles/Navbar.module.css";
import { FaRegUser } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { LuShoppingCart } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { useAuthContext } from "../../contexts/AuthContext";
import { IoMdClose } from "react-icons/io";
import {useNavigate} from "react-router-dom";
import imgLogo from "../../public/imgs/logoSep.png";

function Navbar() {
  const { MenuToogle, setOpen, open } = useAuthContext();
  const navigate = useNavigate();

  // ✅ Función para redirigir correctamente
  const handleGeneroClick = (genero) => {
    navigate(`/categoria/${genero.toLowerCase()}`);
    setOpen(false); // Cierra el menú responsive
  };

  return (
    <header>
      <nav className={styles.navbar}>
        <img
  className={styles.logo}
  src={imgLogo}
  alt="Logo"
  onClick={() => navigate("/")}
  style={{ cursor: "pointer" }} // 👈 opcional: cambia el cursor al pasar sobre el logo
/>


        {/* Menú principal */}
        <ul className={styles.izquierda}>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("nuevo");
              }}
            >
              Nuevo
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("hombre");
              }}
            >
              Hombre
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("mujer");
              }}
            >
              Mujer
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("unisex");
              }}
            >
              Unisex
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("accesorios");
              }}
            >
              Accesorios
            </a>
          </li>
        </ul>

        {/* Iconos de la derecha */}
        <ul className={styles.menuDerecha}>
          <li>
            <a href="#">
              <FaRegUser />
            </a>
          </li>
          <li>
            <a href="#">
              <IoSearch />
            </a>
          </li>
          <li>
            <a href="#">
              <LuShoppingCart />
            </a>
          </li>
        </ul>

        {/* Icono menú responsive */}
        <div className={styles.MenuIcono} onClick={MenuToogle}>
          <IoMenu />
        </div>

        {/* Menú responsive */}
        <ul className={`${styles.MenuResponsive} ${open ? styles.Active : ""}`}>
          <div className={styles.IconClose}>
            <IoMdClose onClick={MenuToogle} />
          </div>

          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("nuevo");
              }}
            >
              Nuevo
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("hombre");
              }}
            >
              Hombre
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("mujer");
              }}
            >
              Mujer
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("unisex");
              }}
            >
              Unisex
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleGeneroClick("accesorios");
              }}
            >
              Accesorios
            </a>
          </li>
     
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;