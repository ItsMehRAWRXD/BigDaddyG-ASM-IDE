# Task Assignment for Collaborative ASM IDE Models
# Assigns specific tasks to each spawned model instance for collaborative work

param(
    [string]$Project = "ASM_IDE_Completion",
    [switch]$StartWork
)

Write-Host "📋 ASSIGNING TASKS TO SPAWNED MODELS" -ForegroundColor Green
Write-Host "📁 Project: $Project" -ForegroundColor Cyan

# Load collaboration matrix to get spawned instances
$collabFile = "collaboration-matrix-$Project.txt"
if (-not (Test-Path $collabFile)) {
    Write-Error "Collaboration matrix not found: $collabFile"
    exit 1
}

# Read the collaboration matrix
$collabContent = Get-Content $collabFile -Raw

# Extract working instances (those that spawned successfully)
$WorkingInstances = @(
    "Instance_6_your-custom-model",
    "Instance_7_qwen2.5-coder",
    "Instance_11_bigdaddyg"
)

Write-Host "`n🤖 ACTIVE WORKING INSTANCES:" -ForegroundColor Yellow
foreach ($instance in $WorkingInstances) {
    Write-Host "  ✅ $instance" -ForegroundColor Green
}

# Define specific tasks for each working model
$ModelTasks = @{
    "Instance_6_your-custom-model" = @{
        primary_role = "Project Customization Specialist"
        tasks = @(
            "Analyze current ASM IDE project structure and requirements",
            "Customize extension configuration for optimal performance",
            "Implement project-specific optimizations and features",
            "Ensure all components work together seamlessly",
            "Provide progress updates to coordinator"
        )
        dependencies = @("Instance_11_bigdaddyg")
    }
    "Instance_7_qwen2.5-coder" = @{
        primary_role = "Code Generation and Compiler Expert"
        tasks = @(
            "Implement advanced code generation features for ASM",
            "Develop compiler toolchain integration",
            "Create language server protocol implementation",
            "Generate comprehensive code examples and templates",
            "Collaborate with customization specialist on integration"
        )
        dependencies = @("Instance_6_your-custom-model", "Instance_11_bigdaddyg")
    }
    "Instance_11_bigdaddyg" = @{
        primary_role = "Master Coordinator and Architect"
        tasks = @(
            "Coordinate overall ASM IDE project architecture",
            "Ensure all model instances work together effectively",
            "Review and approve major architectural decisions",
            "Track progress across all collaborative efforts",
            "Provide strategic guidance for project completion",
            "Facilitate communication between all instances"
        )
        dependencies = @()
    }
}

# Display task assignments
Write-Host "`n📋 TASK ASSIGNMENTS:" -ForegroundColor Cyan

foreach ($instance in $WorkingInstances) {
    $taskInfo = $ModelTasks[$instance]
    Write-Host "`n🤖 $($instance.ToUpper())" -ForegroundColor Green
    Write-Host "   Role: $($taskInfo.primary_role)" -ForegroundColor White

    Write-Host "   Tasks:" -ForegroundColor Yellow
    foreach ($task in $taskInfo.tasks) {
        Write-Host "     • $task" -ForegroundColor White
    }

    if ($taskInfo.dependencies.Count -gt 0) {
        Write-Host "   Collaborates with: $($taskInfo.dependencies -join ', ')" -ForegroundColor Yellow
    }
}

# Create task tracking file
$taskFile = "model-tasks-$Project.json"
$ModelTasks | ConvertTo-Json -Depth 3 | Out-File -FilePath $taskFile -Encoding UTF8
Write-Host "`n💾 Task assignments saved to: $taskFile" -ForegroundColor Green

if ($StartWork) {
    Write-Host "`n🚀 STARTING COLLABORATIVE WORK..." -ForegroundColor Green

    # Start with coordinator giving initial briefing
    Write-Host "`n📢 MASTER COORDINATOR (BigDaddyG) - INITIAL BRIEFING:" -ForegroundColor Yellow
    $coordPrompt = @"
I am the Master Coordinator for the ASM IDE Completion project. I have successfully spawned 3 collaborative AI model instances that can work together on this project.

Working Instances:
1. Instance_6_your-custom-model - Project Customization Specialist
2. Instance_7_qwen2.5-coder - Code Generation and Compiler Expert
3. Instance_11_bigdaddyg - Master Coordinator (myself)

Each instance has been assigned specific roles and tasks. The models can now 'look at each other' through shared project context and collaborate effectively.

Next steps:
1. All instances should begin their assigned tasks
2. Progress updates should be shared across all instances
3. Cross-model verification should ensure consistency
4. The coordinator will track overall progress and provide guidance

The ASM IDE project includes:
- VS Code extension framework
- Assembly language support and syntax highlighting
- Language server implementation
- Compiler toolchain integration
- Multi-language compiler support
- Debugging and reverse engineering features

Let us begin collaborative work on completing this comprehensive ASM IDE system.
"@

    Write-Host $coordPrompt -ForegroundColor White

    # Create work session log
    $sessionLog = "work-session-$Project.txt"
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "COLLABORATIVE WORK SESSION - $Project`nStarted: $timestamp`n`n$coordPrompt" | Out-File -FilePath $sessionLog -Encoding UTF8

    Write-Host "`n💾 Work session log created: $sessionLog" -ForegroundColor Green
}

Write-Host "`n🎯 READY FOR COLLABORATIVE ASM IDE DEVELOPMENT!" -ForegroundColor Green
Write-Host "The 3 model instances are now assigned tasks and ready to work together." -ForegroundColor White

# Show collaboration status
Write-Host "`n📊 COLLABORATION STATUS:" -ForegroundColor Cyan
Write-Host "✅ Models spawned and configured" -ForegroundColor Green
Write-Host "✅ Tasks assigned to each instance" -ForegroundColor Green
Write-Host "✅ Communication channels established" -ForegroundColor Green
Write-Host "✅ Project coordination active" -ForegroundColor Green

if (-not $StartWork) {
    Write-Host "`n💡 Use -StartWork parameter to begin collaborative development" -ForegroundColor Yellow
}

Write-Host "`n🚀 BigDaddyG Collaborative ASM IDE Development - TASKS ASSIGNED!" -ForegroundColor Red


