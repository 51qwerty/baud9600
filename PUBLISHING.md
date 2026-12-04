# Publishing Guide for Baud9600 Nikola Site

This guide provides step-by-step instructions for deploying the Baud9600 Nikola static site to a production web server.

## Prerequisites

- Nikola site has been built successfully (`nikola build`)
- Access to a production web server
- SSH access to the server (for most deployment methods)

## Step 1: Build the Site

Before deploying, ensure your site is built with the latest changes:

```bash
cd nikola-baud9600
nikola build
```

The built site will be in the `output/` directory.

## Step 2: Choose Your Deployment Method

### Method A: Deploy via rsync (Recommended for Traditional Hosting)

This is the simplest method for deploying to a traditional web server.

1. **Configure your deployment settings** in `conf.py`:

   Find the `DEPLOY_COMMANDS` section and update it:
   ```python
   DEPLOY_COMMANDS = {
       'default': [
           "rsync -rvz --delete output/ user@yourserver.com:/var/www/html/baud9600/"
       ]
   }
   ```

2. **Replace the placeholder values**:
   - `user` - your SSH username
   - `yourserver.com` - your server hostname or IP
   - `/var/www/html/baud9600/` - the destination path on your server

3. **Test SSH connection**:
   ```bash
   ssh user@yourserver.com
   ```

4. **Deploy the site**:
   ```bash
   nikola deploy
   ```

### Method B: Manual Upload via SCP

If you prefer manual control:

1. **Build the site**:
   ```bash
   nikola build
   ```

2. **Upload using SCP**:
   ```bash
   scp -r output/* user@yourserver.com:/var/www/html/baud9600/
   ```

### Method C: Manual Upload via FTP/SFTP

1. **Build the site**:
   ```bash
   nikola build
   ```

2. **Connect to your server** using an FTP client (FileZilla, Cyberduck, etc.)

3. **Upload the contents** of the `output/` directory to your web server's document root

### Method D: Deploy to GitHub Pages

1. **Install the GitHub Pages plugin** (if not already installed):
   ```bash
   nikola plugin -i github_deploy
   ```

2. **Configure in `conf.py`**:
   ```python
   GITHUB_DEPLOY_BRANCH = 'gh-pages'
   GITHUB_SOURCE_BRANCH = 'master'
   GITHUB_COMMIT_SOURCE = False
   ```

3. **Deploy**:
   ```bash
   nikola github_deploy
   ```

### Method E: Deploy via Git to Your Own Server

1. **On your server**, set up a bare git repository:
   ```bash
   mkdir -p /var/repos/baud9600.git
   cd /var/repos/baud9600.git
   git init --bare
   ```

2. **Create a post-receive hook** on the server:
   ```bash
   cat > /var/repos/baud9600.git/hooks/post-receive << 'EOF'
   #!/bin/bash
   GIT_WORK_TREE=/var/www/html/baud9600 git checkout -f
   EOF
   chmod +x /var/repos/baud9600.git/hooks/post-receive
   ```

3. **On your local machine**, add the remote and push:
   ```bash
   cd output
   git init
   git add .
   git commit -m "Initial site build"
   git remote add production user@yourserver.com:/var/repos/baud9600.git
   git push production master
   ```

## Step 3: Verify Deployment

1. **Check file permissions** on the server:
   ```bash
   ssh user@yourserver.com
   chmod -R 755 /var/www/html/baud9600
   ```

2. **Visit your site** in a web browser to verify it's working

3. **Check for broken links**:
   ```bash
   nikola check -l
   ```

## Web Server Configuration

### Apache Configuration

If using Apache, ensure your virtual host or .htaccess is configured:

```apache
<Directory /var/www/html/baud9600>
    Options -Indexes +FollowSymLinks
    AllowOverride All
    Require all granted
</Directory>
```

### Nginx Configuration

If using Nginx:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html/baud9600;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Automated Deployment Workflow

For continuous deployment, create a script `deploy.sh`:

```bash
#!/bin/bash
set -e

echo "Building site..."
nikola build

echo "Deploying to production..."
nikola deploy

echo "Deployment complete!"
echo "Visit: http://yourdomain.com"
```

Make it executable:
```bash
chmod +x deploy.sh
```

Then deploy with:
```bash
./deploy.sh
```

## Troubleshooting

### Issue: Permission Denied

**Solution**: Ensure your SSH key is added to the server's authorized_keys:
```bash
ssh-copy-id user@yourserver.com
```

### Issue: Files Not Updating

**Solution**: Clear the cache and rebuild:
```bash
nikola clean
nikola build
nikola deploy
```

### Issue: 404 Errors

**Solution**: Check that:
- Files are in the correct directory on the server
- Web server is configured to serve from the correct document root
- File permissions are correct (644 for files, 755 for directories)

### Issue: CSS/Images Not Loading

**Solution**: Check the `SITE_URL` in `conf.py` matches your production URL:
```python
SITE_URL = "http://yourdomain.com/"
```

## Rollback Procedure

If you need to rollback to a previous version:

1. **Keep backups** of your output directory:
   ```bash
   cp -r output output.backup.$(date +%Y%m%d)
   ```

2. **To rollback**, simply deploy the backup:
   ```bash
   rsync -rvz --delete output.backup.YYYYMMDD/ user@yourserver.com:/var/www/html/baud9600/
   ```

## Post-Deployment Checklist

- [ ] Site loads correctly at production URL
- [ ] All navigation links work
- [ ] Images and CSS load properly
- [ ] No broken links (run `nikola check -l`)
- [ ] Mobile responsiveness works
- [ ] Analytics/tracking code is working (if configured)
- [ ] RSS feed is accessible
- [ ] sitemap.xml is accessible

## Regular Maintenance

1. **Rebuild and redeploy** after making content changes:
   ```bash
   nikola build && nikola deploy
   ```

2. **Update Nikola** periodically:
   ```bash
   pip install --upgrade nikola
   ```

3. **Monitor** your server logs for errors

4. **Backup** your source files regularly (the entire `nikola-baud9600` directory)

## Security Recommendations

- Use HTTPS (configure SSL/TLS certificates)
- Keep Nikola and dependencies updated
- Ensure proper file permissions on server
- Enable security headers in web server config
- Regular backups of both source and deployed files

## Support

For Nikola-specific issues, see: https://getnikola.com/documentation.html
