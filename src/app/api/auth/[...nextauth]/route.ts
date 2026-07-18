import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "user@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
       
        if (credentials?.email === "admin@portal.com" && credentials?.password === "Admin123") {
          return { id: "1", name: "System Admin", email: "admin@portal.com", role: "Admin" };
        }
        if (credentials?.email === "user@portal.com" && credentials?.password === "User1234") {
          return { id: "2", name: "John Doe", email: "user@portal.com", role: "User" };
        }
        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login", 
  },
  secret: process.env.NEXTAUTH_SECRET || "supersecretdevelopmentkey",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
