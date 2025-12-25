## 1. Setup

1. Install the Prisma CLI

```bash
# npm
npm install prisma --save-dev
npm install @prisma/client

# pnpm
pnpm add -D prisma
pnpm add @prisma/client

# yarn
yarn add --dev prisma
yarn add @prisma/client

# bun
bun add -d prisma
bun add @prisma/client
```

2. Initialize Prisma

```bash
npx prisma init
pnpm exec prisma init
yarn prisma init
bun prisma init
```

- This generates `prisma/schema.prisma` and a template `.env`.

3. Configure your database connection string in `.env.local`

```env
DATABASE_URL="..."
DIRECT_URL="..."
```

- It’s common to include `.env.local` in `.gitignore` and keep local-only values or secrets here.

4. Generate the Prisma Client

```bash
# npm
npx prisma generate
pnpm exec prisma generate
yarn prisma generate
bun prisma generate
```

- This generates a type-safe client in `@prisma/client` based on your current schema.

---

## 2. Modifying the Schema

1. Open `prisma/schema.prisma` and add or edit your models. Example:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  createdAt DateTime @default(now())
}
```

2. Create and apply a migration

```bash
npx prisma migrate dev --name <your_migration_name>
pnpm exec prisma migrate dev --name <your_migration_name>
yarn prisma migrate dev --name <your_migration_name>
bun prisma migrate dev --name <your_migration_name>
```

- Replace `--name <your_migration_name>` with a descriptive name (e.g., `add_user_and_post` or `create_products_table`).
- Migration files will be generated in `prisma/migrations` and applied to your local database.

3. Regenerate the Prisma Client

```bash
npx prisma generate
pnpm exec prisma generate
yarn prisma generate
bun prisma generate
```

- Always run this after changing your schema to keep your type definitions up to date.
