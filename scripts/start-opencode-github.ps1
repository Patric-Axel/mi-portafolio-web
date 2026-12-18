$ErrorActionPreference = 'Stop'

$openCodeCommand = Get-Command opencode.cmd -ErrorAction Stop
$tokenPointer = [IntPtr]::Zero

try {
  $secureToken = Read-Host 'GitHub fine-grained PAT (solo lectura; entrada oculta)' -AsSecureString
  if ($secureToken.Length -eq 0) {
    throw 'El token está vacío.'
  }

  $tokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
  $env:GITHUB_PERSONAL_ACCESS_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tokenPointer)

  Write-Host 'Validando GitHub MCP...'
  $mcpStatus = (& $openCodeCommand.Source mcp list 2>&1 | Out-String)
  $mcpExitCode = $LASTEXITCODE
  Write-Host $mcpStatus

  if ($mcpExitCode -ne 0 -or $mcpStatus -notmatch 'github\s+connected') {
    throw 'GitHub MCP no quedó conectado. Revisa el PAT, su vencimiento y permisos de lectura de metadatos y contenidos.'
  }

  Write-Host 'GitHub MCP conectado. Iniciando OpenCode con el PAT disponible solo en este proceso.'
  & $openCodeCommand.Source
} finally {
  if ($tokenPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tokenPointer)
  }

  Remove-Item Env:GITHUB_PERSONAL_ACCESS_TOKEN -ErrorAction SilentlyContinue
}
