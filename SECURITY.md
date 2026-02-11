# Security Guidelines

## 🔒 Protected Files

The following files contain sensitive information and are **excluded from Git**:

### Environment Files (Never Commit!)
- `foodbackend/foodbackend/.env`
- `food-frontend/.env`
- `admin-panel/.env`
- `uploads/` folder (contains user-uploaded images)

### Safe to Commit
- `.env.example` files (templates with placeholder values)
- All source code files
- Configuration files (application.properties uses environment variables)

## ✅ Pre-Commit Checklist

Before pushing to GitHub, verify:

1. **No real credentials in code**
   ```bash
   # Search for potential secrets
   git diff --staged | grep -i "password\|secret\|key"
   ```

2. **All .env files are ignored**
   ```bash
   # Should return nothing
   git status | grep "\.env$"
   ```

3. **Only .env.example files are tracked**
   ```bash
   # Should show .env.example files
   git ls-files | grep "\.env"
   ```

## 🔐 Environment Variables Reference

### Backend (`foodbackend/foodbackend/.env`)
```env
DB_URL=                # MySQL connection string
DB_USERNAME=           # Database username
DB_PASSWORD=           # Database password
JWT_SECRET_KEY=        # 256-bit hex string for JWT signing
RAZORPAY_KEY=          # Razorpay API key
RAZORPAY_SECRET=       # Razorpay API secret
```

### Frontend (`food-frontend/.env`)
```env
VITE_RAZORPAY_KEY=     # Razorpay key for payment (public key)
VITE_API_URL=          # Backend API URL
```

### Admin Panel (`admin-panel/.env`)
```env
VITE_API_URL=          # Backend API URL
```

## 🛡️ Best Practices

### For Development
1. **Never hardcode credentials** in source files
2. **Use environment variables** for all sensitive data
3. **Keep .env files local** - each developer maintains their own
4. **Rotate secrets regularly** especially after team member changes

### For Production
1. **Use environment-specific .env files** (.env.production)
2. **Set environment variables** in your hosting platform (Heroku, AWS, etc.)
3. **Enable HTTPS** for all production endpoints
4. **Use strong JWT secrets** (at least 256 bits)
5. **Implement rate limiting** for API endpoints
6. **Regular security audits** of dependencies

## 🚨 If Credentials are Accidentally Committed

1. **Immediately rotate all exposed credentials**
   - Change database passwords
   - Generate new JWT secret
   - Regenerate Razorpay API keys

2. **Remove from Git history**
   ```bash
   # Use git-filter-repo or BFG Repo-Cleaner
   git filter-repo --path .env --invert-paths
   ```

3. **Force push to remote** (if already pushed)
   ```bash
   git push --force
   ```

4. **Notify team members** to pull the updated history

## 📧 Security Contacts

Report security vulnerabilities to: [your-email@example.com]

---

**Remember:** Security is everyone's responsibility. When in doubt, don't commit!
