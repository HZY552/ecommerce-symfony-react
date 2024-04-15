// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    webpackDevMiddleware: config => {
      // 添加轮询配置
      config.watchOptions = {
        poll: 1000, // 每秒询问文件系统变动一次
        aggregateTimeout: 300, // 文件变更聚合延迟300毫秒
      };
      return config;
    },
};
  
export default nextConfig;
  