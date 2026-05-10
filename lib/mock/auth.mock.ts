import type { MockUser } from "@/types/auth"

export const MOCK_USERS: MockUser[] = [
  {
    id: "u1",
    name: "Sarah Chen",
    email: "sarah@triponomics.com",
    password: "demo1234",
    role: "Travel Manager",
    avatar: null,
    company: "Acme Corporation",
  },
  {
    id: "u2",
    name: "Rahul Verma",
    email: "rahul@triponomics.com",
    password: "demo1234",
    role: "CFO",
    avatar: null,
    company: "Acme Corporation",
  },
]
