import styles from "../../styles/ProductCatalog.module.css"
import { dataProducts } from "../../utils/DataProducts.jsx";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi"
import { useRef ,useState} from "react";
import { IoCartOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function ProductCatalog() {
  const { tipo } = useParams();
  const navigate = useNavigate();

  // 🔹 Mapa de categorías agrupadas
  const mapCategoria = {
    "camisetas y camisas": ["camisa"],
    "pantalones y sudaderas": ["pantalon", "pantaloncorto", "sudadera"],
    "buzos y chaquetas": ["buzo", "chaqueta"],
    "gorras y accesorios": ["gorra", "accesorio", "accesorios"],
    "accesorios": ["accesorio", "accesorios"], // ✅ extra para "Accesorios" directo
  };

  // 🔹 Normalizamos el texto del parámetro
  const tipoNormalizado = tipo.toLowerCase();

  // 🔹 Filtrado inteligente según tipo
  const productosFiltrados = dataProducts.filter((item) => {
    const categoria = item.categoria?.toLowerCase();
    const genero = item.genero?.toLowerCase();

    // Si el tipo es "hombre", "mujer" o "unisex" → filtra por genero
    if (["hombre", "mujer", "unisex"].includes(tipoNormalizado)) {
      return genero === tipoNormalizado;
    }

    // Si el tipo es "accesorios" → filtra por categoria
    if (tipoNormalizado === "accesorios") {
      return categoria === "accesorio" || categoria === "accesorios";
    }

    // Si es una categoría agrupada (mapCategoria)
    const categoriasRelacionadas = mapCategoria[tipoNormalizado];
    if (categoriasRelacionadas) {
      return categoriasRelacionadas.includes(categoria);
    }

    return false;
  });

  const handleNavigate = (id) => navigate(`/producto/${id}`);

  const carrouselRefs = useRef([]);
  const [showSize, setShowSize] = useState(dataProducts.map(() => false));

  const onClickLeft = (id, e) => {
    e.stopPropagation();
    if (carrouselRefs.current[id]) {
      carrouselRefs.current[id].scrollLeft -= carrouselRefs.current[id].offsetWidth;
    }
  };

  const onClickRight = (id, e) => {
    e.stopPropagation();
    if (carrouselRefs.current[id]) {
      carrouselRefs.current[id].scrollLeft += carrouselRefs.current[id].offsetWidth;
    }
  };

  return (
    <section className={styles.body}>
      <p className={styles.Titulo}>Catálogo de productos: {tipo}</p>
      <div className={styles.cardContainer}>
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto, id) => (
            <div
              className={styles.card}
              key={id}
              onClick={() => handleNavigate(producto.id)}
            >
              {producto.foto.length > 1 && (
                <HiChevronLeft
                  className={styles.CarruselLeft}
                  onClick={(e) => onClickLeft(id, e)}
                />
              )}

              <div
                className={styles.imgContainer}
                ref={(el) => (carrouselRefs.current[id] = el)}
              >
                {producto.foto.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    className={styles.imagenProducto}
                  />
                ))}
              </div>

              <div className={styles.Text}>
                <p>{producto.nombre}</p>
                <div
                  className={styles.colorBox}
                  style={{ backgroundColor: producto.color }}
                ></div>
                <p>{producto.precio}</p>
                <IoCartOutline className={styles.iconoCarro} />
              </div>

              {producto.foto.length > 1 && (
                <HiChevronRight
                  className={styles.carruselRight}
                  onClick={(e) => onClickRight(id, e)}
                />
              )}
            </div>
          ))
        ) : (
          <p className={styles.noResults}>
            No hay productos disponibles en esta categoría o género.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductCatalog;