# Setup environment variables with custom endpoint selection

Write-Host "`n⚠️  PROOF OF SIN PROTOCOL - API Configuration ⚠️`n" -ForegroundColor Green

Write-Host "你的 API Key 需要配置正确的 Endpoint。" -ForegroundColor Yellow
Write-Host "常见的 Gemini API 代理服务 Endpoint：`n" -ForegroundColor Cyan

Write-Host "1. OpenAI 官方格式 (默认)" -ForegroundColor White
Write-Host "   https://api.openai.com/v1/chat/completions`n" -ForegroundColor Gray

Write-Host "2. 通用代理服务" -ForegroundColor White
Write-Host "   https://api.gptsapi.net/v1/chat/completions" -ForegroundColor Gray
Write-Host "   https://api.chatanywhere.tech/v1/chat/completions" -ForegroundColor Gray
Write-Host "   https://api.ai-yyds.com/v1/chat/completions`n" -ForegroundColor Gray

Write-Host "3. 自定义 Endpoint" -ForegroundColor White
Write-Host "   请输入您的完整 API Endpoint URL`n" -ForegroundColor Gray

$choice = Read-Host "请选择 (1-3) 或直接输入完整的 Endpoint URL"

$apiEndpoint = ""
switch ($choice) {
    "1" { $apiEndpoint = "https://api.openai.com/v1/chat/completions" }
    "2" { 
        Write-Host "`n选择具体的代理服务：" -ForegroundColor Yellow
        Write-Host "a. https://api.gptsapi.net/v1/chat/completions"
        Write-Host "b. https://api.chatanywhere.tech/v1/chat/completions"
        Write-Host "c. https://api.ai-yyds.com/v1/chat/completions"
        $subChoice = Read-Host "请选择 (a-c)"
        switch ($subChoice) {
            "a" { $apiEndpoint = "https://api.gptsapi.net/v1/chat/completions" }
            "b" { $apiEndpoint = "https://api.chatanywhere.tech/v1/chat/completions" }
            "c" { $apiEndpoint = "https://api.ai-yyds.com/v1/chat/completions" }
            default { $apiEndpoint = "https://api.gptsapi.net/v1/chat/completions" }
        }
    }
    "3" { 
        $apiEndpoint = Read-Host "请输入完整的 Endpoint URL"
    }
    default { $apiEndpoint = $choice }
}

if ($apiEndpoint -eq "") {
    $apiEndpoint = "https://api.openai.com/v1/chat/completions"
}

$envContent = @"
# Gemini API Configuration
AI_API_KEY=sk-M0eI7BpWf8pvGuQ9t6HP2ZVCh4MLYHGtFMlLT50YUazrujgV

# API Endpoint
API_ENDPOINT=$apiEndpoint

# Model Name (recommended: gemini-2.5-pro-preview-p)
# Options: gemini-3-pro-preview-h, gemini-3-pro-preview-u, gemini-2.5-pro-preview-p
MODEL_NAME=gemini-2.5-pro-preview-p
"@

$envPath = Join-Path $PSScriptRoot ".env"

try {
    $envContent | Out-File -FilePath $envPath -Encoding UTF8 -Force
    Write-Host "`n✅ .env file created successfully!" -ForegroundColor Green
    Write-Host "`nConfiguration:" -ForegroundColor Cyan
    Write-Host "  - API Key: sk-M0eI...ujgV" -ForegroundColor Yellow
    Write-Host "  - Endpoint: $apiEndpoint" -ForegroundColor Yellow
    Write-Host "  - Model: gemini-2.5-pro-preview-p" -ForegroundColor Yellow
    Write-Host "`n✨ Please restart the server with 'npm start'`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Error creating .env file: $_" -ForegroundColor Red
}

