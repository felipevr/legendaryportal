# LegendariosRecreation

Aplicação para execução via Docker, expondo a porta `5000`.

## Pré-requisitos

- [Docker](https://www.docker.com/) instalado na máquina.

## Como executar

1. **Build da imagem Docker:**

    ```bash
    docker build -t legendariosrecreation .
    ```

2. **Executar o container:**

    ```bash
    docker run -p 5000:5000 legendariosrecreation
    ```

A aplicação estará disponível em `http://localhost:5000`.

## Licença

Este projeto está licenciado sob os termos da licença MIT.