import { authMiddleware } from "@clerk/nextjs";
 
export default authMiddleware({
  // Array of public routes that don't require authentication
  publicRoutes: [
    '/',
    '/faq',
    '/contact',
    '/newsletter',
    '/api/webhook',
    '/api/newsletter',
    '/api/contact'
  ]
});
 
export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
