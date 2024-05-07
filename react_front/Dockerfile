FROM node:21-alpine

WORKDIR /app

# 首先只复制package.json和package-lock.json文件
COPY package.json package-lock.json ./

# 安装依赖
RUN npm install && npm update

# 复制剩余的项目文件
COPY . .

# 在容器启动时运行开发服务器
CMD ["npm", "start"]

