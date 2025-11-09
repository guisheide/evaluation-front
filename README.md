## Frontend (Vue.js)

```markdown
# Painel de Gestão de Usuários (Frontend)

Este é um painel administrativo (frontend) construído com Vue.js 3, Vite e Tailwind CSS para consumir a [API de Gestão de Usuários](#).

## Tecnologias Utilizadas

* **Vue.js 3** (Composition API)
* **Vite** (Build tool)
* **Vue Router** (Roteamento)
* **Axios** (Requisições HTTP)
* **Tailwind CSS** (Estilização)

## Instalação

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/guisheide/evaluation-front.git
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

## Configuração (Importante!)

Antes de rodar, você **precisa** informar ao frontend onde a sua API (backend) está rodando.

1.  **Abra o arquivo:** `src/api.js`
2.  **Edite a `baseURL`** para apontar para o seu servidor Laravel:

    ```javascript
    // src/api.js
    import axios from 'axios'

    const api = axios.create({
      // Altere esta linha para a URL do seu backend
      baseURL: 'http://localhost:8000/api' 
    })
    
    export default api
    ```

## Executando o Projeto

1.  **Inicie o servidor de desenvolvimento (Vite):**
    ```bash
    npm run dev
    ```

2.  Abra o seu navegador e acesse `http://localhost:5173` (ou a porta indicada no seu terminal).

### Build para Produção

Para gerar os arquivos finais para deploy:

```bash
npm run build
