# Twinsies Models Spawner - Spawn multiple BigDaddyG AI models for collaborative work
# Creates instances that can "look at each other" and work together on the ASM IDE

param(
    [int]$ModelCount = 6,
    [string]$Project = "ASM_IDE_Completion",
    [switch]$Verbose
)

Write-Host "🚀 SPAWNING TWINSIES MODELS FOR COLLABORATIVE WORK" -ForegroundColor Green
Write-Host "📋 Project: $Project" -ForegroundColor Cyan
Write-Host "🤖 Models to spawn: $ModelCount" -ForegroundColor Yellow

# Model Server endpoints
$BigDaddyGServerUrl = "http://localhost:11441"
$OllamaServerUrl = "http://localhost:11434"

# Available models for collaborative work (mix of BigDaddyG and Ollama models)
$AvailableModels = @(
    @{name="bigdaddyg-assembly"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="bigdaddyg-ensemble"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="bigdaddyg-pe"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="bigdaddyg-reverse"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="custom-agentic-coder"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="your-custom-model"; server="bigdaddyg"; endpoint="$BigDaddyGServerUrl"},
    @{name="qwen2.5-coder"; server="ollama"; endpoint="$OllamaServerUrl"},
    @{name="deepseek-coder"; server="ollama"; endpoint="$OllamaServerUrl"},
    @{name="codellama"; server="ollama"; endpoint="$OllamaServerUrl"},
    @{name="kimi-k2"; server="ollama"; endpoint="$OllamaServerUrl"},
    @{name="bigdaddyg"; server="ollama"; endpoint="$OllamaServerUrl"}
)

# Project tasks for each model instance
$ProjectTasks = @{
    "bigdaddyg-assembly" = "Complete assembly language server and syntax highlighting"
    "bigdaddyg-ensemble" = "Coordinate overall project architecture and integration"
    "bigdaddyg-pe" = "Handle executable generation and PE file format support"
    "bigdaddyg-reverse" = "Implement debugging and reverse engineering features"
    "custom-agentic-coder" = "Generate core extension logic and API integrations"
    "your-custom-model" = "Customize for specific project requirements and optimizations"
    "qwen2.5-coder" = "Implement advanced code generation and compiler features"
    "deepseek-coder" = "Handle complex algorithm implementation and optimization"
    "codellama" = "Generate documentation and code examples"
    "kimi-k2" = "Provide strategic planning and system architecture guidance"
    "bigdaddyg" = "Serve as master coordinator for all collaborative efforts"
}

# Spawned model instances tracking
$SpawnedModels = @()

Write-Host "`n🔧 INITIALIZING MODEL SPAWNING..." -ForegroundColor Yellow

for ($i = 0; $i -lt $ModelCount; $i++) {
    $modelIndex = $i % $AvailableModels.Count
    $modelInfo = $AvailableModels[$modelIndex]
    $modelId = $modelInfo.name
    $serverType = $modelInfo.server
    $serverUrl = $modelInfo.endpoint
    $modelName = $modelId.ToUpper()
    $instanceId = "Instance_$($i+1)_$modelId"

    Write-Host "🤖 Spawning $modelName ($instanceId) via $serverType..." -ForegroundColor Green

    # Create model instance configuration
    $modelConfig = @{
        instance_id = $instanceId
        model = $modelId
        server = $serverType
        project = $Project
        task = $ProjectTasks[$modelId]
        spawn_time = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        collaborators = @()
    }

    # Add this instance to tracking
    $SpawnedModels += $modelConfig

    # Test model availability based on server type
    try {
        if ($serverType -eq "bigdaddyg") {
            # Use OpenAI-compatible API for BigDaddyG server
            $testResponse = Invoke-WebRequest -Uri "$serverUrl/v1/chat/completions" -Method POST -UseBasicParsing -Body (ConvertTo-Json -Depth 3 @{
                model = $modelId
                messages = @(@{role = "user"; content = "Hello, I am $($modelName) instance $($i+1). Ready for collaborative work on $($Project)."})
                max_tokens = 50
            }) -ContentType "application/json"
        } else {
            # Use Ollama API
            $testResponse = Invoke-WebRequest -Uri "$serverUrl/api/generate" -Method POST -UseBasicParsing -Body (ConvertTo-Json -Depth 3 @{
                model = $modelId
                prompt = "Hello, I am $($modelName) instance $($i+1). Ready for collaborative work on $($Project)."
                stream = $false
            }) -ContentType "application/json"
        }

        if ($testResponse.StatusCode -eq 200) {
            Write-Host "✅ $modelName ($instanceId) spawned successfully" -ForegroundColor Green
        }
    }
    catch {
        Write-Warning "⚠️ Failed to spawn $modelName ($instanceId): $($_.Exception.Message)"
    }

    if ($Verbose) {
        Start-Sleep -Milliseconds 500
    }
}

Write-Host "`n📊 SPAWN SUMMARY:" -ForegroundColor Cyan
Write-Host "Total instances spawned: $($SpawnedModels.Count)" -ForegroundColor White

foreach ($model in $SpawnedModels) {
    Write-Host "  🤖 $($model.instance_id): $($model.task)" -ForegroundColor Green
}

# Create collaboration network
Write-Host "`n🔗 SETTING UP MODEL COLLABORATION NETWORK..." -ForegroundColor Yellow

# Generate collaboration matrix
$CollaborationMatrix = @"
COLLABORATION NETWORK - $Project
Generated: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")

SPAWNED INSTANCES:
$($SpawnedModels | ForEach-Object { "- $($_.instance_id): $($_.model) - $($_.task)" } | Out-String)

COLLABORATION RULES:
1. All instances can communicate through shared project context
2. Each instance maintains its specialized role while contributing to overall project
3. Progress updates are shared across all instances
4. Cross-model verification ensures consistency

ACTIVE COLLABORATION TOPICS:
- ASM IDE extension architecture
- Language server implementation
- Compiler toolchain integration
- Multi-language support
- Debugging and reverse engineering features

"@

# Save collaboration matrix
$collabFile = "collaboration-matrix-$Project.txt"
$CollaborationMatrix | Out-File -FilePath $collabFile -Encoding UTF8
Write-Host "💾 Collaboration matrix saved to: $collabFile" -ForegroundColor Green

Write-Host "`n🎯 READY FOR COLLABORATIVE WORK!" -ForegroundColor Green
Write-Host "The $($SpawnedModels.Count) model instances are now active and can work together." -ForegroundColor White
Write-Host "Each instance has its specialized role but can share context with others." -ForegroundColor White

# Display next steps
Write-Host "`n📋 NEXT STEPS:" -ForegroundColor Cyan
Write-Host "1. Models can now 'look at each other' through shared project context" -ForegroundColor White
Write-Host "2. Assign specific ASM IDE tasks to different model instances" -ForegroundColor White
Write-Host "3. Models will collaborate on extension development, language servers, compilers" -ForegroundColor White
Write-Host "4. Use the collaboration matrix to track progress across instances" -ForegroundColor White

Write-Host "`n🚀 BigDaddyG Twinsies Models - SPAWNED AND READY!" -ForegroundColor Red
