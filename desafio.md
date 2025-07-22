# 🏨 Teste Técnico - Aplicação React para Gerenciamento de Hotéis

Você deve desenvolver uma aplicação React para gerenciamento de hotéis que se conecta com uma API REST. O projeto testará suas habilidades em **React**, **gerenciamento de estado**, **autenticação**, **roteamento** e **integração com APIs**.

---

## 1. 🧱 Stack Tecnológica

* **React** (obrigatório)
* **TypeScript** (recomendado)
* **Roteamento:** React Router ou similar
* **UI:** Material-UI, Ant Design, Chakra UI, Tailwind CSS ou similar
* **HTTP Client:** Axios, React Query ou similar
* **Build Tool:** Vite, Create React App ou similar

---

## 2. 🔗 API Backend

O backend já está disponível e rodando em:

```
https://teste-frontend-214086466912.us-central1.run.app
```

### 🔐 Endpoints Disponíveis

#### Autenticação

* `POST /api/login`

  * **Body:**

    ```json
    {
      "username": "teste",
      "password": "senha"
    }
    ```
  * **Retorno:** JWT token

#### Hotéis

* `GET /api/hotels` (requer autenticação)

  * **Query params:** `limit`, `offset`, `name`, `city`, `country`, `rating`
  * **Headers:**
    `Authorization: Bearer <token>`

* `GET /api/hotels/:place_id` (requer autenticação)

  * **Headers:**
    `Authorization: Bearer <token>`

---

## 3. 🧾 Estrutura de Dados

Cada hotel possui os seguintes campos principais:

* `place_id`: ID único do hotel
* `nome_hotel_auxiliar`: Nome do hotel
* `endereco_logradouro_auxiliar`: Logradouro
* `endereco_bairro_auxiliar`: Bairro
* `municipio_fornecedor_auxiliar`: Cidade
* `pais_fornecedor_auxiliar`: País
* `endereco_completo_auxiliar`: Endereço completo
* `cep_fornecedor_auxiliar`: CEP
* `latitude_fornecedor_auxiliar`: Latitude
* `longitude_fornecedor_auxiliar`: Longitude
* `rating`: Avaliação geral (0-10)
* `reviews`: Número de avaliações
* `Estrelas`: Classificação por estrelas (0-5)
* `cadeia_auxiliar`: Cadeia hoteleira
* `in_best_district_booking`: Está no melhor distrito (0/1)
* `AddedDate`: Data de adição ao sistema
* `pointOfInterests`: Pontos de interesse
* `rating_conforto`: Rating de conforto
* `rating_limpeza`: Rating de limpeza
* `rating_localizacao`: Rating de localização
* `cnpj`: CNPJ
* `Website`: Website
* `telefone_fornecedor_auxiliar`: Telefone
* `bookingUrl`: URL pública

---

## 4. ✅ Funcionalidades Obrigatórias

### 1. Página de Login

* Formulário com campos `username` e `password`
* Validação de campos obrigatórios
* Tratamento de erros de autenticação
* Redirecionamento automático após login bem-sucedido
* Persistência do token JWT para rotas protegidas

### 2. Página de Listagem de Hotéis

* Lista paginada de hotéis
* Filtros opcionais:

  * Nome do hotel
  * Cidade
  * País
  * Rating mínimo
* Paginação com controles (`limit` / `offset`)
* Cards ou lista responsiva com informações principais
* Link para a página de detalhes
* Liberdade para incrementar com componentes e features que julgar relevante

### 3. Página de Detalhes do Hotel

* Exibição completa das informações do hotel
* Layout responsivo e bem estruturado
* Botão de voltar para a listagem
* Liberdade para incrementar com componentes e features que julgar relevante

---

## 5. 📦 Entrega

1. **Código Fonte:** Repositório Git com histórico de commits
2. **README:** Documentação de instalação e execução

---

## 6. 💡 Dicas

* Foque primeiro nas funcionalidades obrigatórias
* Mantenha o código limpo e bem documentado
* Evite usar IA — conseguimos identificar quando aplicado
* No dia da entrevista técnica, o projeto deve estar rodando pelo menos no seu localhost para demonstração

---

## 7. 📋 Recomendações

### Segurança no Frontend

* Proteja contra ataques como **XSS** e **CSRF**
* Armazene e transmita o token JWT de forma segura

### **Testes** Automatizados

* Inclua testes unitários com **Jest** e **React Testing Library**
* Se possível, adicione testes de integração ou E2E para funcionalidades principais

### Acessibilidade (a11y)

* Use atributos **ARIA**, contraste adequado e suporte à navegação por teclado
* Priorize uma experiência inclusiva para todos

### Performance e Otimizações

* Use **lazy loading**, **memoização** e otimize renderizações
* Utilize ferramentas como **Lighthouse** para avaliar e melhorar o desempenho
