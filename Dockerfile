FROM node:22-alpine

# Define o diretório de trabalho dentro do contêiner.
WORKDIR /app

# Copia os arquivos de manifest do npm para o diretório de trabalho.
# Isso permite que o Docker use o cache para a instalação de dependências.
COPY package*.json ./

# Instala todas as dependências do projeto.
RUN npm install

# Copia todo o resto do código da aplicação para o diretório de trabalho.
COPY . .

# Expõe a porta 3000, que sua aplicação provavelmente usa.
# Se a sua aplicação usa outra porta, altere este número.
EXPOSE 3000

# Comando para rodar a aplicação quando o contêiner for iniciado.
# Use o mesmo comando que você usa localmente, mas sem o 'npm run'.
CMD [ "npm", "run", "dev" ]