# 🧩 **MERN E-Commerce – Backend Documentation**
*(backend.md)*

This document explains the backend architecture, folder structure, conventions, and coding rules for the **MERN E-Commerce backend**.

Use this document whenever adding new features, routes, services, models, or debugging.

---

## 📁 **Backend Folder Structure**

```
backend/
  server.js
  package.json
  .env
  backend.md              # This file
  config/
    db.js
  controllers/
  models/
  routes/
  services/
  middlewares/
  utils/
    logger.js
    generateToken.js
  logs/
    access.log
    error.log
    combined.log
  emails/
    templates/
  scripts/
    clearLogs.js
```

---

## 🚀 **Backend Technology Stack**
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT authentication  
- Winston logging  
- Morgan HTTP logging  
- bcryptjs  
- dotenv  

---

## 🔧 **Environment Variables (.env)**

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_ecommerce
JWT_SECRET=your-secret-key
NODE_ENV=development
LOG_LEVEL=debug
```

---

## 🖥 **Server Entry (server.js)**

Responsibilities:
- Initialize Express
- Load middleware
- Connect MongoDB
- Mount routes
- Use loggers
- Use error handler
- Listen on port

---

## 🛣 **Routing Architecture**

```
routes/
  authRoutes.js
  userRoutes.js
  productRoutes.js
```

Routes call controllers.

---

## 🎯 **Controller Architecture**

Controllers:
- Receive request
- Call service logic
- Return JSON
- Use next(err) for errors

---

## ⚙️ **Service Layer**

Services:
- Handle logic
- Talk to database
- Throw errors with statusCode

---

## 🧱 **Models (Mongoose)**

Schemas inside `/models` folder.

---

## 🔐 **Auth Middleware**
JWT verify + user attach.

---

## 🔥 **Error Handling Middleware**
Logs errors + returns clean JSON.

---

## 📜 **Logging (Winston + Morgan)**

- `logger.js` handles:
  - error.log
  - combined.log
  - console logging

- Morgan writes:
  - access.log  
  in readable format:
```
22-Nov-2025:09:49:50 +0000 | GET /api/products | Status: 200 | Time: 12.44 ms
```

---

## 🔄 **Log Maintenance**

`npm run clear-logs`

Runs:  
`scripts/clearLogs.js`

Deletes log files.

---

## 🔌 **Database Connection**
Handled via `config/db.js`.

---

## 🧭 **Naming Conventions**
- camelCase files  
- PascalCase models  
- kebab-case URLs  
- folder names plural  

---

## 📝 **How To Add New Features**

1. Create model  
2. Create service  
3. Create controller  
4. Create route  
5. Mount route in server  
6. Add validation + logging  

---

## 🧪 **Example Request**

“Add product API”  
→ generate model, service, controller, route, update server.js.

---

Backend ready for scalable MERN application.
