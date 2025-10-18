# testPuntoredFrontend

Frontend para el proyecto **PuntoRed**, desarrollado con **React**, **TypeScript** y **Vite**.

---

## 📦 Descripción

Este proyecto representa la interfaz de usuario para la plataforma de recargas **PuntoRed**. Está construido usando **Vite** como bundler, **React** para la capa de componentes y **TypeScript** para el tipado estático.  
El objetivo es proveer una interfaz moderna, eficiente y fácilmente escalable para la gestión de recargas y servicios asociados.

---

## 🚀 Instalación y ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/sams0ft/testPuntoredFrontend.git
cd testPuntoredFrontend
```

### 2️⃣ Instalar dependencias

```bash
npm install
# o con pnpm
pnpm install
```

### 3️⃣ Ejecutar el servidor de desarrollo

```bash
npm run dev
```

### 4️⃣ Generar build de producción

```bash
npm run build
```

### 5️⃣ Visualizar el build

```bash
npm run preview
```



## 🛠️ Tecnologías utilizadas

- **React 18+**
- **TypeScript**
- **Vite**
- **ESLint**
- **Axios** (para peticiones HTTP)
- **TailwindCSS** (para estilos utilitarios, si está configurado)
- **React Router** (para navegación)

---

## ⚙️ Scripts disponibles

| Comando | Descripción |
|----------|--------------|
| `npm run dev` | Inicia el entorno de desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | Ejecuta el linter para verificar errores de código |

---

## 📄 Configuración de ESLint

El proyecto incluye reglas base para mantener un estilo consistente y evitar errores comunes en TypeScript y React.

Ejemplo de configuración:

```js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
      },
    },
  },
]);
```

---

## 🧠 Buenas prácticas

- Usa **tipos estrictos** de TypeScript.  
- Crea componentes pequeños y reutilizables.  
- Separa la lógica de negocio en `services/`.  
- Maneja correctamente errores y estados de carga.  
- Define variables de entorno para URLs del backend (`.env`).  

---

## 🧷 Licencia

Este proyecto está bajo la licencia **MIT**.

```text
MIT License
Copyright (c) 2025
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

---

## 👨‍💻 Autor

Desarrollado por **Santiago Arias Mosquera**  
📧 Contacto: [sams0ft](https://github.com/sams0ft)

