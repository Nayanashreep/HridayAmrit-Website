# Website Not Loading - Troubleshooting Guide

## Common Issues & Solutions

### 1. Check Dev Server Status
```bash
# Make sure dev server is running
npm run dev
```

### 2. Clear Cache & Restart
```powershell
# Clear Next.js cache
Remove-Item -Recurse -Force .next

# Clear node_modules cache (if needed)
Remove-Item -Recurse -Force node_modules/.cache

# Restart dev server
npm run dev
```

### 3. Check Environment Variables
Verify `.env.local` has all required variables:
```bash
# Firebase Admin (required for news/articles)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Clerk (required for admin)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Cloudinary (required for media)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 4. Check Browser Console
Open browser DevTools (F12) and check:
- **Console tab**: Look for JavaScript errors
- **Network tab**: Check for failed requests (red items)
- **Application tab**: Check if service workers are causing issues

### 5. Check Terminal Output
Look for errors in the terminal where `npm run dev` is running:
- Firebase initialization errors
- Module not found errors
- Port conflicts (default: 3000)

### 6. Common Error Messages

#### "Module not found"
```bash
# Reinstall dependencies
npm install
```

#### "Port 3000 is already in use"
```bash
# Kill the process or use a different port
npm run dev -- -p 3001
```

#### "Firebase Admin initialization failed"
- Check `.env.local` has correct Firebase credentials
- Verify private key has proper line breaks (`\n`)

#### "Clerk failed to load"
- Check Clerk credentials are correct
- Verify Clerk dashboard has correct redirect URLs
- Clear browser cache

### 7. Test Specific Routes

Try accessing different routes to isolate the issue:
- Homepage: `http://localhost:3000/`
- News page: `http://localhost:3000/news`
- Admin sign-in: `http://localhost:3000/admin/sign-in`

### 8. Check Middleware
The `middleware.ts` file protects admin routes. If it's causing issues:
```typescript
// Temporarily disable to test
export const config = {
  matcher: [],  // Empty matcher = middleware disabled
}
```

### 9. Verify Dependencies
```bash
# Check for outdated or conflicting packages
npm outdated

# Update if needed
npm update
```

### 10. Check Node Version
```bash
node --version
# Should be v18 or higher
```

## What Information to Provide

When reporting the issue, please share:

1. **Error message** from terminal or browser console
2. **Which page** is not loading (homepage, news, admin, etc.)
3. **Browser** you're using
4. **Terminal output** when running `npm run dev`
5. **Screenshot** of the error (if visible)

## Quick Reset

If nothing works, try a complete reset:
```powershell
# 1. Clear all caches
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules

# 2. Reinstall dependencies
npm install

# 3. Restart dev server
npm run dev
```
