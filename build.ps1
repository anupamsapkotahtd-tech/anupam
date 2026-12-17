$ErrorActionPreference = 'Stop'
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
Set-Location 'C:\Users\Administrator\Documents\GitHub\anupam'
& 'C:\Program Files\nodejs\npm.cmd' run build