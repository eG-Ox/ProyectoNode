import React, { useRef } from 'react';
import './index.css'; // ajusta la ruta si tu CSS está en otro lugar

export default function Index() {
  const menuToggleRef = useRef(null);

  const closeMenu = () => {
    if (menuToggleRef.current) menuToggleRef.current.checked = false;
  };

  return (
    <>
      {/* Checkbox para controlar el menú (debe estar antes del header) */}
      <input
        ref={menuToggleRef}
        type="checkbox"
        id="menu-toggle"
        className="menu-toggle"
      />

      {/* Header Principal */}
      <header className="header">
        <div className="header__container">
          <img
            src="/Imagenes/logo2.jpg"
            alt="Logo Sabores Amazonía"
            className="header__logo"
          />
          <h1 className="header__title">Sabores de la Amazonía Peruana</h1>
          <p className="header__subtitle">Descubre los tesoros culinarios de nuestra selva</p>

          {/* Menú Hamburguesa */}
          <label htmlFor="menu-toggle" className="hamburger">
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
          </label>
        </div>
      </header>

      {/* Overlay para cerrar el menú */}
      <label htmlFor="menu-toggle" className="overlay"></label>

      {/* Menú Móvil */}
      <nav className="mobile-menu">
        <div className="mobile-menu__container">
          <ul className="mobile-menu__list">
            <li className="mobile-menu__item">
              <a href="#inicio" className="mobile-menu__link" onClick={closeMenu}>Inicio</a>
            </li>
            <li className="mobile-menu__item">
              <a href="#platos" className="mobile-menu__link" onClick={closeMenu}>Platos Típicos</a>
            </li>
            <li className="mobile-menu__item">
              <a href="#ingredientes" className="mobile-menu__link" onClick={closeMenu}>Ingredientes</a>
            </li>
            <li className="mobile-menu__item">
              <a href="#historia" className="mobile-menu__link" onClick={closeMenu}>Historia</a>
            </li>
            <li className="mobile-menu__item">
              <a href="#recetas" className="mobile-menu__link" onClick={closeMenu}>Recetas</a>
            </li>
            <li className="mobile-menu__item">
              <a href="#contacto" className="mobile-menu__link" onClick={closeMenu}>Contacto</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Menú de Navegación Fijo (Desktop) */}
      <nav className="navbar">
        <div className="navbar__container">
          <ul className="navbar__list">
            <li className="navbar__item">
              <a href="#inicio" className="navbar__link navbar__link--active">Inicio</a>
            </li>
            <li className="navbar__item">
              <a href="#platos" className="navbar__link">Platos Típicos</a>
            </li>
            <li className="navbar__item">
              <a href="#ingredientes" className="navbar__link">Ingredientes</a>
            </li>
            <li className="navbar__item">
              <a href="#historia" className="navbar__link">Historia</a>
            </li>
            <li className="navbar__item">
              <a href="#recetas" className="navbar__link">Recetas</a>
            </li>
            <li className="navbar__item">
              <a href="#contacto" className="navbar__link">Contacto</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="main">
        {/* Sección Inicio */}
        <section id="inicio" className="section section--hero">
          <div className="section__container">
            <div className="hero__content">
              <h2 className="section__title">Bienvenidos a la Gastronomía Amazónica</h2>
              <p className="section__text">
                La Amazonía peruana alberga una riqueza culinaria incomparable, donde los sabores ancestrales 
                se combinan con ingredientes únicos de la selva para crear experiencias gastronómicas únicas.
              </p>
              <a href="#platos" className="cta-button">Descubre los Sabores</a>
            </div>

            <div className="hero__image">
              <img
                src="/Imagenes/portada2.jpg"
                alt="Platos típicos de la gastronomía amazónica peruana"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Sección Platos Típicos */}
        <section id="platos" className="section">
          <div className="section__container">
            <h2 className="section__title">Platos Típicos</h2>
            <div className="dishes">
              <div className="dish-card">
                <h3 className="dish-card__title">Juane</h3>
                <p className="dish-card__description">
                  Plato festivo preparado con arroz, pollo, huevos y especias, envuelto en hojas de bijao.
                </p>
              </div>

              <div className="dish-card">
                <h3 className="dish-card__title">Tacacho con Cecina</h3>
                <p className="dish-card__description">
                  Plátano verde machacado acompañado de cecina de cerdo y chorizo regional.
                </p>
              </div>

              <div className="dish-card">
                <h3 className="dish-card__title">Paiche a la Plancha</h3>
                <p className="dish-card__description">
                  Pescado gigante de la Amazonía preparado a la plancha con especias locales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Ingredientes */}
        <section id="ingredientes" className="section section--alt">
          <div className="section__container">
            <h2 className="section__title">Ingredientes de la Selva</h2>
            <div className="ingredients">
              <div className="ingredient">
                <div className="ingredient-inner">
                  <div className="ingredient-front">
                    <h3 className="ingredient__name">Plátano Verde</h3>
                    <p className="ingredient__description">Base fundamental de muchos platos amazónicos.</p>
                  </div>
                  <div className="ingredient-back">
                    <img src="/Imagenes/platano.png" alt="Plátano Verde" className="ingredient__image" />
                  </div>
                </div>
              </div>

              <div className="ingredient">
                <div className="ingredient-inner">
                  <div className="ingredient-front">
                    <h3 className="ingredient__name">Yuca</h3>
                    <p className="ingredient__description">Tubérculo esencial en la dieta amazónica.</p>
                  </div>
                  <div className="ingredient-back">
                    <img src="/Imagenes/yuca.jpg" alt="Yuca" className="ingredient__image" />
                  </div>
                </div>
              </div>

              <div className="ingredient">
                <div className="ingredient-inner">
                  <div className="ingredient-front">
                    <h3 className="ingredient__name">Culantro</h3>
                    <p className="ingredient__description">Hierba aromática que caracteriza los sabores selváticos.</p>
                  </div>
                  <div className="ingredient-back">
                    <img src="/Imagenes/culantro.jpg" alt="Culantro" className="ingredient__image" />
                  </div>
                </div>
              </div>

              <div className="ingredient">
                <div className="ingredient-inner">
                  <div className="ingredient-front">
                    <h3 className="ingredient__name">Ají Charapita</h3>
                    <p className="ingredient__description">El ají más pequeño y picante del mundo.</p>
                  </div>
                  <div className="ingredient-back">
                    <img src="/Imagenes/aji charapita.jpg" alt="Ají Charapita" className="ingredient__image" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Historia */}
        <section id="historia" className="section">
          <div className="section__container">
            <h2 className="section__title">Historia Culinaria</h2>
            <p className="section__text">
              La gastronomía amazónica peruana es el resultado de miles de años de tradición indígena, 
              enriquecida por la biodiversidad única de la región. Los pueblos originarios desarrollaron 
              técnicas de cocción y conservación que se mantienen hasta hoy.
            </p>
            <p className="section__text">
              La influencia de las migraciones y el intercambio cultural ha creado una fusión única que 
              caracteriza la cocina amazónica contemporánea, manteniendo siempre el respeto por los 
              ingredientes locales y las técnicas ancestrales.
            </p>
          </div>
        </section>

        {/* Sección Recetas */}
        <section id="recetas" className="section section--alt">
          <div className="section__container">
            <h2 className="section__title">Recetas Tradicionales</h2>
            <p className="section__text">
              Próximamente compartiremos recetas auténticas de la cocina amazónica, 
              transmitidas de generación en generación por las familias de la región.
            </p>
          </div>
        </section>

        {/* Sección Contacto */}
        <section id="contacto" className="section">
          <div className="section__container">
            <h2 className="contact__title">¡Solicita Ya!</h2>
            <p className="contact__text">
              ¿Quieres recibir más información sobre la gastronomía amazónica? 
              Completa el formulario y nos pondremos en contacto contigo.
            </p>

            <div className="contact__grid">
              {/* Formulario de Contacto */}
              <div className="contact__form-container">
                <h3 className="contact__form-title">Formulario de Contacto</h3>
                <form className="contact__form" action="#" method="POST">
                  <div className="form__row">
                    <div className="form__group">
                      <label htmlFor="nombre" className="form__label">Nombre *</label>
                      <input type="text" id="nombre" name="nombre" className="form__input" required />
                    </div>
                    <div className="form__group">
                      <label htmlFor="apellidos" className="form__label">Apellidos *</label>
                      <input type="text" id="apellidos" name="apellidos" className="form__input" required />
                    </div>
                  </div>

                  <div className="form__row">
                    <div className="form__group">
                      <label htmlFor="email" className="form__label">Correo Electrónico *</label>
                      <input type="email" id="email" name="email" className="form__input" required />
                    </div>
                    <div className="form__group">
                      <label htmlFor="telefono" className="form__label">Teléfono</label>
                      <input type="tel" id="telefono" name="telefono" className="form__input" />
                    </div>
                  </div>

                  <div className="form__group">
                    <label htmlFor="interes" className="form__label">¿Qué te interesa más?</label>
                    <select id="interes" name="interes" className="form__select">
                      <option value="">Selecciona una opción</option>
                      <option value="platos">Platos Típicos</option>
                      <option value="ingredientes">Ingredientes Amazónicos</option>
                      <option value="recetas">Recetas Tradicionales</option>
                      <option value="historia">Historia Culinaria</option>
                      <option value="otros">Otros</option>
                    </select>
                  </div>

                  <div className="form__group">
                    <label htmlFor="mensaje" className="form__label">Mensaje</label>
                    <textarea id="mensaje" name="mensaje" className="form__textarea" rows="4" placeholder="Cuéntanos qué te gustaría saber..."></textarea>
                  </div>

                  <div className="form__group">
                    <label className="form__checkbox-label">
                      <input type="checkbox" name="newsletter" className="form__checkbox" />
                      <span className="form__checkbox-text">Quiero recibir noticias y recetas por email</span>
                    </label>
                  </div>

                  <button type="submit" className="form__submit">Enviar Solicitud</button>
                </form>
              </div>

              {/* Mapa de Google Maps */}
              <div className="contact__map-container">
                <h3 className="contact__map-title">Ubicación</h3>
                <div className="contact__map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.819!2d-73.2476!3d-3.7497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91e0bd1e733e3c1f%3A0x3f2a2c1d1b1b1b1b!2sIquitos%2C%20Peru!5e0!3m2!1ses!2spe!4v1234567890!5m2!1ses!2spe"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa Iquitos"
                  />
                </div>

                <div className="contact__info">
                  <h4>Información de Contacto</h4>
                  <p><strong>📍 Dirección:</strong> Iquitos, Loreto, Perú</p>
                  <p><strong>📧 Email:</strong> info@saboresamazonia.pe</p>
                  <p><strong>📞 Teléfono:</strong> +51 999 888 777</p>
                  <p><strong>🕒 Horario:</strong> Lun-Vie: 9:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__container">
          <img src="/Imagenes/logo2.jpg" alt="Logo Sabores Amazonía" className="footer__logo" />

          <div className="footer__contact">
            <h3 className="footer__contact-title">Contacto</h3>
            <p className="footer__contact-text">
              ¿Quieres saber más sobre la gastronomía amazónica? Contáctanos para más información.
            </p>
            <div className="footer__contact-info">
              <p><strong>Email:</strong> info@saboresamazonia.pe</p>
              <p><strong>Teléfono:</strong> +51 999 888 777</p>
            </div>
          </div>

          <p className="footer__text">&copy; 2025 Sabores de la Amazonía Peruana. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
