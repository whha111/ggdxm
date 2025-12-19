# Fix environment variables for PROOF OF SIN PROTOCOL
# This script sets up the correct API endpoint for Gemini proxy service

Write-Host "`n⚠️  PROOF OF SIN PROTOCOL - API Configuration Fix ⚠️`n" -ForegroundColor Green

# Common API endpoints for Gemini proxy services
Write-Host "Please select your API provider:" -ForegroundColor Cyan
Write-Host "1. api.gptsapi.net (Common Gemini proxy)"
Write-Host "2. api.closeai-proxy.xyz"
Write-Host "3. api.openai-hk.com"
Write-Host "4. Custom endpoint (you will enter manually)"
Write-Host ""

$choice = Read-Host "Enter your choice (1-4)"

$apiEndpoint = switch ($choice) {
    "1" { "https://api.gptsapi.net/v1/chat/completions" }
    "2" { "https://api.closeai-proxy.xyz/v1/chat/completions" }
    "3" { "https://api.openai-hk.com/v1/chat/completions" }
    "4" { 
        Read-Host "Enter your custom API endpoint"
    }
    default { "https://api.gptsapi.net/v1/chat/completions" }
}

$envContent = @"
# Gemini API Configuration
AI_API_KEY=sk-M0eI7BpWf8pvGuQ9t6HP2ZVCh4MLYHGtFMlLT50YUazrujgV

# API Endpoint - Updated for Gemini proxy service
API_ENDPOINT=$apiEndpoint

# Model Name (recommended: gemini-2.5-pro-preview-p)
MODEL_NAME=gemini-2.5-pro-preview-p
"@

$envPath = Join-Path $PSScriptRoot ".env"

try {
    $envContent | Out-File -FilePath $envPath -Encoding UTF8 -Force
    Write-Host "`n✅ .env file updated successfully!" -ForegroundColor Green
    Write-Host "`nNew Configuration:" -ForegroundColor Cyan
    Write-Host "  - API Endpoint: $apiEndpoint" -ForegroundColor Yellow
    Write-Host "  - Model: gemini-2.5-pro-preview-p" -ForegroundColor Yellow
    Write-Host "`n⚠️  Please restart the server with 'npm start'`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Error creating .env file: $_" -ForegroundColor Red
}

