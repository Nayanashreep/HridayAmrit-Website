# Clerk Dashboard Configuration

To ensure proper redirects after sign-in, you need to configure the allowed redirect URLs in your Clerk Dashboard.

## Steps:

1. **Go to Clerk Dashboard**
   - Visit: https://dashboard.clerk.com
   - Select your application: "devoted-heron-52"

2. **Configure Redirect URLs**
   - Go to: **Configure** → **Paths**
   - Or go to: **Configure** → **Sessions**

3. **Add These URLs:**

   **Sign-in redirect:**
   ```
   http://localhost:3000/admin/dashboard
   ```

   **Sign-up redirect:**
   ```
   http://localhost:3000/admin/dashboard
   ```

   **After sign-out:**
   ```
   http://localhost:3000
   ```

4. **For Production (when you deploy):**
   Add your production URLs:
   ```
   https://yourdomain.com/admin/dashboard
   ```

## Alternative: Check "Allow all redirect URLs" (Development Only)

For local development, you can temporarily enable:
- Go to **Configure** → **Sessions**
- Enable "Allow all redirect URLs" (⚠️ Only for development!)

## Verify Sign-In Flow:

1. Clear cache: `Remove-Item -Recurse -Force .next`
2. Restart dev server: `npm run dev`
3. Go to: `http://localhost:3000/admin/sign-in`
4. Sign in
5. Should redirect to: `http://localhost:3000/admin/dashboard`

---

**Note:** The middleware.ts file has been created to protect admin routes. This ensures only authenticated users can access `/admin/*` routes.
