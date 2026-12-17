cd "C:\Users\Administrator\Documents\GitHub\anupam"
echo Upgrading @astrojs/tailwind to v3.x for Astro v7 compatibility...
call "C:\Program Files\nodejs\npm.cmd" install @astrojs/tailwind@^3.0.0
echo Installed versions:
node -e "console.log('tailwind:', require('./package.json').dependencies['@astrojs/tailwind'])"
echo Building...
call "C:\Program Files\nodejs\npm.cmd" run build