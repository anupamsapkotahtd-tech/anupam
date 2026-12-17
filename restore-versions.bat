cd "C:\Users\Administrator\Documents\GitHub\anupam"
echo Restoring original dependency versions from package.json...
call "C:\Program Files\nodejs\npm.cmd" install astro@7.5.2 @astrojs/tailwind@2.1.3 @astrojs/check@0.9.4 @astrojs/sitemap@3.3.1 tailwindcss@3.4.17
echo Installed versions:
node -e "console.log('astro:', require('./package.json').dependencies.astro)"
node -e "console.log('tailwindcss:', require('./package.json').dependencies.tailwindcss)"
node -e "console.log('@astrojs/tailwind:', require('./package.json').dependencies['@astrojs/tailwind'])"
node -e "console.log('@astrojs/check:', require('./package.json').dependencies['@astrojs/check'])"
node -e "console.log('@astrojs/sitemap:', require('./package.json').dependencies['@astrojs/sitemap'])"
echo Building...
call "C:\Program Files\nodejs\npm.cmd" run build