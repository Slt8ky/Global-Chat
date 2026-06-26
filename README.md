# 📄 Project Documentation

## 📝 Project Overview
A fully functional **real-time social chat application** built with **Next.js**, **Shadcn UI**, and **Supabase**.  
Supports **real-time friend management**, **link sharing**, **instant messaging**, and multiple advanced optimized features.  

## 📸 Project Screenshots
<img width="2560" height="1317" alt="localhost_3000_login" src="https://github.com/user-attachments/assets/44337e6a-fc7e-4709-87e4-399aa0b19df3" />  
<img width="2560" height="1317" alt="localhost_3000_" src="https://github.com/user-attachments/assets/402b74b8-5f20-4736-bcb9-55760db1b2a3" />  
<img width="2560" height="1317" alt="localhost_3000_ (1)" src="https://github.com/user-attachments/assets/9ba8a9cd-8065-47a3-b210-34f702cf5511" />  
<img width="2560" height="1317" alt="localhost_3000_ (2)" src="https://github.com/user-attachments/assets/e3c97a8b-4d0a-43f9-acf1-d5c0389d0909" />  
<img width="2560" height="1317" alt="localhost_3000_ (3)" src="https://github.com/user-attachments/assets/049567b2-4244-4823-8d17-bb573a0df196" />  
<img width="2560" height="1317" alt="localhost_3000_home" src="https://github.com/user-attachments/assets/cdc846a2-4181-4408-ac28-e88a14c4ce30" />  
<img width="2560" height="1317" alt="localhost_3000_home_" src="https://github.com/user-attachments/assets/14a4eab8-c69c-47ff-8e04-8ebe5edcc017" />  
<img width="484" height="177" alt="Screenshot 2026-06-26 094437" src="https://github.com/user-attachments/assets/6fa91672-8824-4be8-96db-03a017d0a90c" />  
<img width="532" height="319" alt="Screenshot 2026-06-26 094451" src="https://github.com/user-attachments/assets/cd08d629-8a25-48fb-9f92-38ba6eefcabc" />  
<img width="397" height="100" alt="Screenshot 2026-06-26 094559" src="https://github.com/user-attachments/assets/dbea888f-56fb-4386-a680-e82e28ef9697" />  
<img width="1266" height="300" alt="Screenshot 2026-06-26 095217" src="https://github.com/user-attachments/assets/a3346d64-b3cf-42cc-a9a9-b96750e29382" />  
<img width="603" height="226" alt="Screenshot 2026-06-26 095228" src="https://github.com/user-attachments/assets/ac980ae8-e6e9-405d-a5ae-376334d65de7" />  

## 🛠️ Technology Stack
- **Next.js** (App Router / Dynamic Route Segment)  
- **Shadcn UI**  
- **Supabase** (Database + Realtime Subscription)  
- **Clsx + Tailwind Merge** (class name optimization)  
- **Sonner** (toast notification)  

## ✨ Core Features
All data updates take effect instantly on all connected clients without page reload.  
- **Realtime friend list sync**  
- **Realtime friend request send / accept / delete**  
- **Realtime chat message send & receive**  
- **Realtime conversation status update**  
- **Realtime shared link delivery between users**  

## 🤝 Client Interaction
- **Add & delete friends dynamically**  
- **Send and receive friend invitation links**  
- **One-on-one realtime chat conversation**  
- **Sync user interaction status across all devices**  
- **Complete database CRUD with realtime subscription**  

## 📚 Key Learnings
### ⚛️ React Core Concepts
- **State & Effect lifecycle management**  
- **useCallback performance optimization**  
- **Context Provider global state management**  
- **Parent to child state control & props passing**  
- **useEffect cleanup functions**  
- **AbortController cancel pending async requests**  
- **Resolve Next.js hydration mismatch errors**  

### 💻 Javascript & Typescript
- **Mutation difference: Primitive vs Non-Primitive data types**  
- **Advanced regular expression validation**  
- **TS advanced type handling: Partial / Omit / Pick**  

### 🌐 Next.js & Supabase
- **Supabase full CRUD operation & Realtime subscription**  
- **Route.ts backend API design (GET / POST / DELETE)**  
- **Dynamic route segment [id] usage**  
- **Params & request body data parsing & validation**  

## 🚧 Improvements Plan
- **Support document file sending**  
- **Drag & drop file upload**  
- **Voice message sending & playback**  
- **Infinite scroll partial data fetch (scrollTop lazy load)**  
- **Pin top conversation function**  
- **Full mobile responsive adaptation**  

## ⚙️ Project Startup Guide
### 1️⃣ Environment setup
``pnpm i``  
``cp .env.example .env.local``  
Fill all required secret keys inside ``.env.local``  

### 2️⃣ Run Web Dev Mode 💻
``pnpm dev``  

> [!TIP]
> Right-click the friend in the sidebar to copy email or unfriend.