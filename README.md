# Emily Castillo - Webpage Personal

Hecho con **React + TypeScript + Tailwind CSS** y usando Vite.

## Stack

| Herramienta | Por qué |
|---|---|
| React + TypeScript | Me ayuda con las estructuras de componentes  |
| Tailwind CSS | Para estilizar mi sitio de una manera rápida y sin usar CSS |
| Headless UI | Para el uso de una barra de navegación y side menu |
| Heroicons | Librería de íconos que es consistente con el sistema de diseño de Tailwind's |
| React Router | Para poder hacer el routing entre páginas |

## Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.tsx      # Barra de navegación para laptos pero side bar en celular
│   ├── InfoCard.tsx    # Tarjeta de bienvenida e información en el home page
│   └── Footer.tsx      # Footer con links a páginas e información de contacto
├── pages/
│   ├── aboutme.tsx     # Bio, datos, y habilidades técnicas
│   ├── interests.tsx   # Intereses con explicación e imágenes
│   └── games.tsx       # "Juego" de adivinar el número (Lo hice en modo chiste)
├── images/             # Imagenes importantes como el logo, fotos e imagen del juego
└── App.tsx             # Definiciones de las rutas
```

## Decisiones de diseño

**Layout** — `App.tsx` usa `flex flex-col min-h-screen` con `flex-1` en `<main>`, para que el footer siempre se encuentra hasta abajo de cada página, sin importar la longitud de esta.

**Rutas del navbar** — `<Navbar />` y `<Footer />` están fuera de `<Routes>` para que persistan a través de todas las páginas sin afectar o verse afectadas por la navegación.

**Estilo consistente** — `InfoCard` y `AboutMe` usan el mismo color en sus secciones con un gradiente de morado a rosado para crear una continuidad visual a través de todas las páginas.

**Modo oscuro** — Se basa completamente en la `dark:` variant de Tailwind, pues noté que cada componente define tanto un color claro como oscuro.

**Imágenes locales** — Assets como el logo, foto de perfil, e imágenes de mis intereses son importados directamente del folder "images" (`import foto from "../images/fotoemilita.jpeg"`) para que Vite se encargue de todo al correr el programa.

**Página de intereses** — Uso un grid de tres columnas con `hover:scale-105` en imágenes para darle ese toque interactivo a la página, y un fondo oscuro `bg-gray-900` para que las fotos se resalten.

**Página de juego** — Lo hice como broma y para reflejar lo que aprendimos en clase. Es algo simple en donde el input del usuario se refleja en el texto como si la computadora "adivinara" lo que pasa por su mente. Lo hice para mostrar cómo vamos creciendo en nuestro aprendizaje sobre el uso de React, y como algo tan simple como aprender a hacer un user input, see convirtió en algo más avanzado como esta página. 