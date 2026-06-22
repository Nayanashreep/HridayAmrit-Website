# Get New Clerk Credentials

Your current Clerk application (`enough-bird-79.clerk.accounts.dev`) is failing to load. Follow these steps to create a new one:

## Steps:

1. **Go to Clerk Dashboard**
   - Visit: https://dashboard.clerk.com
   - Sign in to your account

2. **Create New Application**
   - Click "Add application" or "Create application"
   - Name it: "Hridayamrit Foundation Admin"
   - Select authentication methods you want (Email, Google, etc.)
   - Click "Create application"

3. **Copy Your New Keys**
   After creation, you'll see:
   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```

4. **Update .env.local**
   Replace these two lines in your `.env.local`:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-new-pk_test_..."
   CLERK_SECRET_KEY="your-new-sk_test_..."
   ```

5. **Clear Cache & Restart**
   ```bash
   # Clear Next.js cache
   Remove-Item -Recurse -Force .next
   
   # Restart dev server
   npm run dev
   ```

## Why This Happens:

- Test Clerk applications can expire or become misconfigured
- The domain `enough-bird-79.clerk.accounts.dev` may have been deleted or restricted
- Network/firewall rules blocking the specific domain

## Alternative: Check Existing Applications

Before creating a new one, check if you have other Clerk applications:
1. Go to https://dashboard.clerk.com
2. Look at your existing applications
3. Try using credentials from a different application

---

**Note:** Keep your other environment variables (Firebase, Cloudinary) unchanged - only update the Clerk keys.
