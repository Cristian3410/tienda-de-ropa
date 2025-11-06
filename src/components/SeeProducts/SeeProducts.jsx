import { useParams, useNavigate } from "react-router-dom";
import styles from "../../styles/SeeProducts.module.css";
import { dataProducts } from "../../utils/DataProducts";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { MdOutlineWhatsapp } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { useRef, useState, useEffect } from "react";

function SeeProducts() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(
    dataProducts.find((item) => item.id === id)
  );
  const [selectImage, setSelectImage] = useState(
    product ? product.foto[0] : null
  );

  const carouselRef = useRef(null);
  const scrollAmount = 300;

  useEffect(() => {
    const prod = dataProducts.find((item) => item.id === id);
    setProduct(prod);
    setSelectImage(prod ? prod.foto[0] : null);
  }, [id]);

  // Carrusel de fotos principal
  const scrollProductLeft = () => {
    const el = document.querySelector(`.${styles.carousel}`);
    if (el) el.scrollLeft -= scrollAmount;
  };
  const scrollProductRight = () => {
    const el = document.querySelector(`.${styles.carousel}`);
    if (el) el.scrollLeft += scrollAmount;
  };

  // Carrusel de productos similares
  const scrollSimilarLeft = () => {
    if (carouselRef.current) carouselRef.current.scrollLeft -= scrollAmount;
  };
  const scrollSimilarRight = () => {
    if (carouselRef.current) carouselRef.current.scrollLeft += scrollAmount;
  };

  const handleClick = (id) => {
    navigate(`/producto/${id}`);
  };

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <section className={styles.Container}>
      <div className={styles.ProductContent}>
        <div className={styles.carouselWrapper}>
          <HiChevronLeft
            onClick={scrollProductLeft}
            className={styles.arrowLeft}
          />
          <ul className={styles.carousel}>
            {product.foto.map((img, index) => (
              <div key={index} onClick={() => setSelectImage(img)}>
                <img
                  className={styles.img1}
                  src={img}
                  alt={`${product.nombre} ${index + 1}`}
                />
              </div>
            ))}
          </ul>
          <HiChevronRight
            onClick={scrollProductRight}
            className={styles.arrowRight}
          />
        </div>

        <div className={styles.container2}>
          {selectImage && (
            <img
              className={styles.imagen}
              src={selectImage}
              alt={product.nombre}
            />
          )}
        </div>

        <div className={styles.TextContainer}>
          <p>{product.nombre}</p>
          <p>${product.precio}</p>
          <div
            className={styles.colorBox}
            style={{ backgroundColor: product.color }}
          ></div>
          <p>Descripción del producto</p>
          <a
            className={styles.Boton2}
            href="https://wa.me/573212226032"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MdOutlineWhatsapp className={styles.Icon} />
            Contactate con un asesor
          </a>
        </div>
      </div>

      <section className={styles.twosection}>
        <div className={styles.wrapper}>
          <p className={styles.Titulo}>Productos similares</p>
          <HiChevronLeft
            onClick={scrollSimilarLeft}
            className={styles.izquierda}
          />
          <div className={styles.Mini} ref={carouselRef}>
            {dataProducts
              .filter((item) => item.id !== product.id)
              .map((item) => (
                <div
                  key={item.id}
                  className={styles.card}
                  onClick={() => handleClick(item.id)}
                >
                  <img
                    className={styles.ImagenesSol}
                    src={item.foto[0]}
                    alt={item.nombre}
                  />
                  <div className={styles.TextContent}>
                    <p>{item.nombre}</p>
                    <p>${item.precio}</p>
                    <div
                      className={styles.colorBox}
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <p>
                      <IoCartOutline className={styles.IconCar} />
                    </p>
                  </div>
                </div>
              ))}
          </div>
          <HiChevronRight
            onClick={scrollSimilarRight}
            className={styles.derecha}
          />
        </div>
      </section>
    </section>
  );
}

export default SeeProducts;
