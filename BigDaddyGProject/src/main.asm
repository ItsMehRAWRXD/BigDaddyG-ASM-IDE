; BigDaddyG Assembly Project: BigDaddyGProject
.386
.model flat, stdcall
option casemap:none

include \masm32\include\windows.inc
include \masm32\include\kernel32.inc
include \masm32\include\user32.inc

includelib \masm32\lib\kernel32.lib
includelib \masm32\lib\user32.lib

.data
    szMsg       db "Hello from BigDaddyGProject!", 0
    szTitle     db "BigDaddyG ASM", 0

.code
start:
    invoke MessageBox, 0, addr szMsg, addr szTitle, MB_OK
    invoke ExitProcess, 0
end start