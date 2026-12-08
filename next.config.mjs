/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // El ícono "N" de desarrollo arriba a la izquierda, para que no tape la barra fija de abajo.
  devIndicators: { position: "top-left" },
};

export default nextConfig;
