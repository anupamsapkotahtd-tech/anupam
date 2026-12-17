cd "C:\Users\Administrator\Documents\GitHub\anupam"
echo Installing Astro 7.4.2 and @astrojs/tailwind 2.2.1 (compatible pair)...
call "C:\Program Files\nodejs\npm.cmd" install astro@7.4.2 @astrojs/tailwind@2.2.1
echo Versions installed:
node -e "console.log('astro:', require('./package.json').dependencies.astro)"
node -e "console.log('tailwindcss:', require('./package.json').dependencies.tailwindcss)"
node -e "console.log('@astrojs/tailwind:', require('./package.json').dependencies['@astrojs/tailwind'])"
echo Building...
call "C:\Program Files\nodejs\npm.cmd" run build