# Setup environment variables for PROOF OF SIN PROTOCOL

Write-Host "`n⚠️  PROOF OF SIN PROTOCOL - Environment Setup ⚠️`n" -ForegroundColor Green

$envContent = @"
# Gemini API Configuration
AI_API_KEY=sk-M0eI7BpWf8pvGuQ9t6HP2ZVCh4MLYHGtFMlLT50YUazrujgV

# API Endpoint (OpenAI-compatible)
API_ENDPOINT=https://api.openai.com/v1/chat/completions

# Model Name (recommended: gemini-2.5-pro-preview-p)
# Options: gemini-3-pro-preview-h, gemini-3-pro-preview-u, gemini-2.5-pro-preview-p
MODEL_NAME=gemini-2.5-pro-preview-p
"@

$envPath = Join-Path $PSScriptRoot ".env"

try {
    $envContent | Out-File -FilePath $envPath -Encoding UTF8 -Force
    Write-Host "✅ .env file created successfully!" -ForegroundColor Green
    Write-Host "`nConfiguration:" -ForegroundColor Cyan
    Write-Host "  - API Key: Set" -ForegroundColor Yellow
    Write-Host "  - Model: gemini-2.5-pro-preview-p" -ForegroundColor Yellow
    Write-Host "  - Stream: Disabled (as recommended)" -ForegroundColor Yellow
    Write-Host "`n✨ You can now run 'npm start' to start the server!`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Error creating .env file: $_" -ForegroundColor Red
    Write-Host "`nPlease manually create .env file with the following content:" -ForegroundColor Yellow
    Write-Host $envContent -ForegroundColor White
}

