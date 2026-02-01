# Performance Tracker PWA

O **Performance Tracker** é uma aplicação Progressive Web App (PWA) de alta performance, projetada com foco em **Offline-First**. Permite que atletas e treinadores registrem dados de performance em ambientes de baixa conectividade, garantindo a integridade e sincronização posterior dos dados.

## 🏗️ Arquitetura e Conceito

A aplicação foi desenhada para ser resiliente e escalável:

- **Offline-First**: Dados primariamente armazenados no cliente via IndexedDB, com Service Workers garantindo funcionamento sem internet.
- **Sincronização Robusta**: Fila de sincronização que resolve conflitos usando `updatedAt` e `clientId`, evitando perda de dados em escritas concorrentes.
- **Containerização Total**: Ambiente 100% reprodutível via Docker, facilitando onboarding e deploy.

## 🧰 Tech Stack

**Frontend**
- Framework: Next.js (App Router + TypeScript)
- Estilização: Tailwind CSS
- Persistência Local: Dexie.js (Wrapper para IndexedDB)
- PWA: Service Workers + Web App Manifest

**Backend**
- Runtime: Node.js com Express
- Banco de Dados: MongoDB
- Validação: Zod (schemas entre Front/Back)

**Infraestrutura**
- Orquestração: Docker & Docker Compose
- Proxy (Opcional): Nginx

## 📦 Estrutura do Projeto

performance-tracker/
│
├─ frontend/ # Next.js PWA
│ ├─ src/app/ # Rotas e UI
│ ├─ src/db/ # Configuração Dexie/IndexedDB
│ └─ src/services/ # API e Fila de Sync
│
├─ backend/ # API Express
│ ├─ src/routes/ # Endpoints REST
│ ├─ src/models/ # Schemas MongoDB
│ └─ src/sync/ # Resolução de conflitos
│
├─ docker-compose.yml # Orquestração de containers
└─ README.md


## 🚀 Como Executar

Certifique-se de ter **Docker** e **Docker Compose** instalados.

```bash
git clone https://github.com/DeJunior007/performance-tracker.git
cd performance-tracker
docker-compose up --build

Acesse:

    Frontend: http://localhost:3000

    Backend: http://localhost:5000

🔌 Funcionalidades

    Registro de Sessão: Input de carga, tipo de treino, RPE e observações, funcionando 100% offline.

    Sync Engine:

        Monitoramento de status de rede (navigator.onLine)

        Botão de sincronização forçada

        Endpoint em batch para múltiplos registros

    Resolução de Conflitos: Estratégia "Last Write Wins" refinada com ID de cliente.


Se você quiser, posso gerar **uma versão com badges de Docker, Node e Next.js**, pronta para GitHub, que deixa o README mais profissional e visual.  

Quer que eu faça isso também?