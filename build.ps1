$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$node = (Get-Command node).Source
if ([int](& $node -p "process.versions.node.split('.')[0]") -lt 22) {
    $node = "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe"
    if (!(Test-Path $node)) { throw 'Node.js 22+ required' }
}
& $node node_modules/typescript/bin/tsc --noEmit
if ($LASTEXITCODE) { throw 'Type check failed' }
& $node node_modules/vite/bin/vite.js build
if ($LASTEXITCODE) { throw 'Build failed' }
