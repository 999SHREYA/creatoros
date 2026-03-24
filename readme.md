backend/
│
├── src/
│   ├── config/           # DB, env configs
│   ├── modules/          # Feature-based architecture
│   │    ├── auth/
│   │    │    ├── auth.controller.js
│   │    │    ├── auth.service.js
│   │    │    ├── auth.routes.js
│   │    │    ├── auth.validation.js
│   │    │
│   │    ├── user/
│   │    ├── workspace/
│   │    ├── task/
│   │    ├── notification/
│   │
│   ├── middleware/
│   │    ├── auth.middleware.js
│   │    ├── error.middleware.js
│   │
│   ├── utils/
│   │    ├── apiResponse.js
│   │    ├── asyncHandler.js
│   │
│   ├── sockets/
│   │    ├── socket.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json






frontend/
│
├── app/
│   ├── (auth)/
│   ├── dashboard/
│   ├── workspace/
│
├── components/
├── lib/               # API clients, helpers
├── hooks/
├── store/             # Zustand / Redux
├── services/          # API calls
├── types/







backend/
│
├── src/
│   ├── config/          # DB, env, cloud configs
│   ├── controllers/     # Request → Response handling
│   ├── services/        # Business logic
│   ├── repositories/    # DB queries (optional but strong signal)
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth, error handler
│   ├── utils/           # Helpers (JWT, logger)
│   ├── validations/     # Joi/Zod schemas
│   ├── sockets/         # Socket.io logic
│   ├── jobs/            # Background jobs (future)
│   ├── constants/       # Roles, enums
│   └── app.ts           # Express app
│
├── server.ts            # Entry point
├── package.json
└── tsconfig.json











frontend/
│
├── app/
│   ├── (auth)/
│   ├── dashboard/
│   ├── workspace/
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── shared/
│
├── lib/
│   ├── api.ts
│   ├── socket.ts
│
├── hooks/
├── store/ (zustand or redux)
├── types/
└── utils/


services/project.service.ts