@echo off
echo Building BigDaddyGProject...
ml /c /coff src\main.asm
link /subsystem:windows src\main.obj
echo Build complete!
pause