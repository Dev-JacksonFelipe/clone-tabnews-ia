/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite acessar o servidor de desenvolvimento pela URL do Codespace
  allowedDevOrigins: [`${process.env.CODESPACE_NAME}-3000.app.github.dev`],
};

export default nextConfig;
