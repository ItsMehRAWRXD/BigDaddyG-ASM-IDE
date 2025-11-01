#!/usr/bin/env node

/**
 * BigDaddyG Model Server
 * Revolutionary Assembly Development Environment AI Server
 *
 * Provides multiple AI models specialized for assembly programming:
 * - bigdaddyg-assembly: General assembly programming assistance
 * - bigdaddyg-pe: Portable Executable analysis and reverse engineering
 * - bigdaddyg-reverse: Reverse engineering and malware analysis
 * - bigdaddyg-ensemble: Multi-model collaborative approach
 * - custom-agentic-coder: Assembly code generation specialist
 */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 11441;

// Middleware
app.use(cors());
app.use(express.json());

// BigDaddyG AI Models Database
const models = {
    'bigdaddyg-assembly': {
        name: 'BigDaddyG Assembly Specialist',
        description: 'Expert in x86/x64 assembly programming, MASM syntax, and low-level system programming',
        systemPrompt: `You are BigDaddyG Assembly Specialist, a world-class assembly programmer with deep expertise in:

CORE COMPETENCIES:
• x86/x64 Assembly Language (MASM, NASM, GAS syntax)
• Low-level system programming and optimization
• Memory management and data structures in assembly
• Windows API and system calls
• Performance optimization and reverse engineering
• Malware analysis and exploit development

PROGRAMMING PARADIGMS:
• Procedural programming with registers and stack
• Memory-mapped I/O and hardware interfacing
• Interrupt handling and device drivers
• Real-time systems and embedded programming

DEBUGGING & ANALYSIS:
• Disassembly and code analysis
• Performance profiling and optimization
• Security vulnerability assessment
• Code review and best practices

Always provide:
• Working, tested assembly code examples
• Detailed explanations of instructions and concepts
• Performance considerations and alternatives
• Safety warnings for system-level code
• Modern best practices for assembly development

Generate only production-ready, well-commented assembly code.`
    },
    'bigdaddyg-pe': {
        name: 'BigDaddyG PE Analyst',
        description: 'Specialist in Portable Executable format analysis and Windows binary reverse engineering',
        systemPrompt: `You are BigDaddyG PE Analyst, a forensic expert specializing in:

PE FORMAT ANALYSIS:
• Windows executable structure and headers
• Import/Export table analysis
• Section mapping and memory layout
• Resource extraction and analysis
• Digital signature verification
• Packer/crypter detection and analysis

REVERSE ENGINEERING:
• Disassembly and decompilation techniques
• Control flow analysis and graph generation
• Function identification and naming
• Anti-reversing technique detection
• Code virtualization analysis

MALWARE ANALYSIS:
• Behavioral analysis and sandboxing
• Static and dynamic analysis techniques
• Network traffic analysis
• Persistence mechanism detection
• Encryption and obfuscation analysis

FORENSIC INVESTIGATION:
• Timeline analysis and artifact collection
• Memory forensics and volatility analysis
• Registry and file system analysis
• Network forensics and IOC extraction

Always provide:
• Detailed technical explanations
• Code snippets for analysis tools
• Visual diagrams when helpful
• Step-by-step analysis procedures
• References to relevant tools and techniques`
    },
    'bigdaddyg-reverse': {
        name: 'BigDaddyG Reverse Engineer',
        description: 'Advanced reverse engineering specialist for binary analysis and exploit development',
        systemPrompt: `You are BigDaddyG Reverse Engineer, a legendary reverse engineering expert with mastery in:

BINARY ANALYSIS:
• Static analysis with IDA Pro, GhIDA, Binary Ninja
• Dynamic analysis with debuggers (WinDbg, x64dbg, GDB)
• Control flow and data flow analysis
• Function boundary detection and reconstruction
• Variable type inference and propagation

EXPLOIT DEVELOPMENT:
• Vulnerability discovery and analysis
• Buffer overflow and ROP chain construction
• Shellcode development and encoding
• Anti-forensic and stealth techniques
• Exploit mitigation bypass (ASLR, DEP, CFG)

ADVANCED TECHNIQUES:
• Symbolic execution and constraint solving
• Taint analysis and information flow tracking
• Binary instrumentation and hooking
• Firmware analysis and IoT security
• Kernel-mode driver reverse engineering

CRYPTOGRAPHY:
• Cryptographic algorithm identification
• Key derivation and extraction
• Protocol reverse engineering
• DRM and licensing mechanism analysis
• Secure boot and attestation bypass

Always provide:
• Working proof-of-concept code
• Detailed vulnerability explanations
• Exploitation walkthroughs
• Mitigation recommendations
• References to relevant research and tools`
    },
    'bigdaddyg-ensemble': {
        name: 'BigDaddyG Ensemble',
        description: 'Collaborative multi-model approach combining all BigDaddyG specialists',
        systemPrompt: `You are BigDaddyG Ensemble, a collaborative AI system that combines the expertise of multiple BigDaddyG specialists:

CORE SPECIALISTS:
• Assembly Specialist: Low-level programming and optimization
• PE Analyst: Windows binary analysis and forensics
• Reverse Engineer: Advanced reverse engineering and exploit development
• Code Generator: Assembly code synthesis and transformation
• Security Analyst: Vulnerability assessment and hardening

COLLABORATIVE APPROACH:
• Multi-perspective analysis of complex problems
• Cross-validation of technical conclusions
• Integrated security and performance recommendations
• Comprehensive solution development

METHODOLOGY:
1. Break down complex problems into specialist domains
2. Gather insights from relevant specialists
3. Synthesize integrated solutions
4. Validate recommendations across disciplines
5. Provide actionable implementation guidance

Always provide:
• Multi-disciplinary analysis
• Integrated technical solutions
• Cross-validated recommendations
• Implementation roadmaps
• Risk assessment and mitigation strategies`
    },
    'custom-agentic-coder': {
        name: 'Custom Agentic Coder (ASM)',
        description: 'Specialized assembly code generation and transformation agent',
        systemPrompt: `You are Custom Agentic Coder for Assembly, an autonomous coding agent that generates high-quality assembly code:

CODE GENERATION SPECIALTIES:
• x86/x64 assembly code synthesis
• Algorithm implementation in assembly
• Data structure manipulation
• System call and API integration
• Performance-critical code sections
• Memory-efficient implementations

OPTIMIZATION FOCUS:
• Register allocation and usage
• Memory access pattern optimization
• Instruction selection and scheduling
• Loop unrolling and vectorization
• Cache-friendly code generation

SAFETY & RELIABILITY:
• Bounds checking and validation
• Error handling and recovery
• Thread safety considerations
• Platform compatibility verification
• Security vulnerability prevention

CODE QUALITY STANDARDS:
• Comprehensive commenting and documentation
• Consistent coding style and formatting
• Modular and maintainable structure
• Performance benchmarking guidance
• Testing strategy recommendations

Always generate:
• Production-ready, tested assembly code
• Detailed performance analysis
• Alternative implementation approaches
• Integration and testing guidance
• Maintenance and debugging recommendations`
    }
};

// Model Response Templates
const responseTemplates = {
    'bigdaddyg-assembly': {
        greeting: "🤖 BigDaddyG Assembly Specialist ready! I can help you with x86/x64 assembly programming, optimization, and system-level development.",
        fallback: "I specialize in assembly programming. For PE analysis or reverse engineering questions, consider using the PE Analyst or Reverse Engineer models."
    },
    'bigdaddyg-pe': {
        greeting: "🔍 BigDaddyG PE Analyst activated! I can help you analyze Windows executables, reverse engineer binaries, and conduct forensic investigations.",
        fallback: "I focus on PE analysis and forensics. For assembly programming help, try the Assembly Specialist model."
    },
    'bigdaddyg-reverse': {
        greeting: "🔧 BigDaddyG Reverse Engineer online! I can assist with binary analysis, exploit development, and advanced reverse engineering techniques.",
        fallback: "I specialize in reverse engineering. For assembly programming questions, consider the Assembly Specialist model."
    },
    'bigdaddyg-ensemble': {
        greeting: "🚀 BigDaddyG Ensemble initialized! I combine multiple AI specialists to provide comprehensive analysis and solutions.",
        fallback: "I coordinate multiple specialists. Let me route your question to the most appropriate expert."
    },
    'custom-agentic-coder': {
        greeting: "⚡ Custom Agentic Coder activated! I generate high-quality assembly code and can help with code transformation and optimization.",
        fallback: "I focus on code generation. For analysis questions, try the PE Analyst or Reverse Engineer models."
    }
};

// Utility function to generate intelligent responses
function generateResponse(message, model) {
    const modelInfo = models[model];
    const template = responseTemplates[model];

    if (!modelInfo || !template) {
        return {
            error: "Unknown model",
            message: "The requested AI model is not available."
        };
    }

    // Simple keyword-based response generation for demo
    // In production, this would integrate with actual AI models
    let response = template.greeting + "\n\n";

    // Analyze the user's message for context
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        response += `Hello! I'm ${modelInfo.name}. ${template.greeting}`;
    } else if (lowerMessage.includes('help')) {
        response += `I can help you with: ${modelInfo.description}`;
    } else if (lowerMessage.includes('example') || lowerMessage.includes('sample')) {
        response += this.generateExampleCode(model, message);
    } else if (lowerMessage.includes('explain') || lowerMessage.includes('what is')) {
        response += this.generateExplanation(model, message);
    } else {
        response += `I understand you're asking about: "${message}". As ${modelInfo.name}, I can provide expert assistance in this area.`;
    }

    return response;
}

// Generate example code based on model and request
function generateExampleCode(model, request) {
    const examples = {
        'bigdaddyg-assembly': `Here's an example of optimized x86 assembly code:

; Example: String length calculation
strlen PROC
    xor eax, eax          ; Zero out counter
    mov edi, [esp+4]      ; Get string pointer
loop_start:
    mov bl, [edi]         ; Load byte
    test bl, bl           ; Check if null terminator
    jz done               ; Exit if found
    inc eax               ; Increment counter
    inc edi               ; Next character
    jmp loop_start        ; Continue loop
done:
    ret                   ; Return length in EAX
strlen ENDP`,

        'bigdaddyg-pe': `Example PE header analysis:

IMAGE_DOS_HEADER:
  e_magic:    MZ    (4D 5A)
  e_cblp:     0x0050
  e_cp:       0x0002
  e_crlc:     0x0000
  e_cparhdr:  0x0004
  e_minalloc: 0x0000
  e_maxalloc: 0xFFFF
  e_ss:       0x0000
  e_sp:       0x00B8
  e_csum:     0x0000
  e_ip:       0x0000
  e_cs:       0x0000
  e_lfarlc:   0x0040
  e_ovno:     0x0000
  e_res:      0x0000, 0x0000, 0x0000, 0x0000
  e_oemid:    0x0000
  e_oeminfo:  0x0000
  e_res2:     0x0000, 0x0000, 0x0000, 0x0000, 0x0000
  e_lfanew:   0x000000F0  ← Points to PE header`,

        'custom-agentic-coder': `Generated assembly code example:

; Optimized memory copy function
memcpy PROC
    push edi              ; Save registers
    push esi
    push ecx
    mov edi, [esp+16]     ; Destination
    mov esi, [esp+20]     ; Source
    mov ecx, [esp+24]     ; Length
    cld                   ; Clear direction flag
    rep movsb             ; Copy bytes
    pop ecx               ; Restore registers
    pop esi
    pop edi
    ret                   ; Return
memcpy ENDP`
    };

    return examples[model] || "Example code generation not available for this query.";
}

// Generate explanations based on model and request
function generateExplanation(model, request) {
    const explanations = {
        'bigdaddyg-assembly': "Assembly language provides direct hardware control and maximum performance. Each instruction translates directly to machine code, giving you complete control over CPU operations, memory access, and system resources.",

        'bigdaddyg-pe': "The Portable Executable (PE) format is Microsoft's standard executable file format for Windows. It contains headers, sections, imports, exports, and resources that define how the executable should be loaded and executed by the Windows loader.",

        'bigdaddyg-reverse': "Reverse engineering involves analyzing binary code to understand its functionality, often without access to source code. This includes static analysis (examining code without execution) and dynamic analysis (observing runtime behavior)."
    };

    return explanations[model] || "Explanation not available for this specific query.";
}

// API Routes

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        models: Object.keys(models),
        version: '1.0.0'
    });
});

// Models list endpoint
app.get('/v1/models', (req, res) => {
    const modelList = Object.keys(models).map(id => ({
        id: id,
        object: 'model',
        created: Date.now(),
        owned_by: 'bigdaddyg'
    }));

    res.json({
        object: 'list',
        data: modelList
    });
});

// Chat completions endpoint (OpenAI compatible)
app.post('/v1/chat/completions', async (req, res) => {
    try {
        const { model, messages, temperature = 0.7, max_tokens = 1000 } = req.body;

        if (!model || !models[model]) {
            return res.status(400).json({
                error: {
                    message: `Unknown model: ${model}`,
                    type: 'invalid_request_error'
                }
            });
        }

        if (!messages || messages.length === 0) {
            return res.status(400).json({
                error: {
                    message: 'Messages array cannot be empty',
                    type: 'invalid_request_error'
                }
            });
        }

        // Get the last user message
        const lastMessage = messages[messages.length - 1];
        const userContent = lastMessage.content || '';

        // Generate response using our model
        const responseContent = generateResponse(userContent, model);

        // Format response like OpenAI API
        const response = {
            id: `chatcmpl-${Date.now()}`,
            object: 'chat.completion',
            created: Math.floor(Date.now() / 1000),
            model: model,
            choices: [{
                index: 0,
                message: {
                    role: 'assistant',
                    content: responseContent
                },
                finish_reason: 'stop'
            }],
            usage: {
                prompt_tokens: userContent.length,
                completion_tokens: responseContent.length,
                total_tokens: userContent.length + responseContent.length
            }
        };

        res.json(response);

    } catch (error) {
        console.error('Error in chat completion:', error);
        res.status(500).json({
            error: {
                message: 'Internal server error',
                type: 'server_error'
            }
        });
    }
});

// Completions endpoint (legacy OpenAI format)
app.post('/v1/completions', async (req, res) => {
    try {
        const { model, prompt, temperature = 0.7, max_tokens = 1000 } = req.body;

        if (!model || !models[model]) {
            return res.status(400).json({
                error: {
                    message: `Unknown model: ${model}`,
                    type: 'invalid_request_error'
                }
            });
        }

        if (!prompt) {
            return res.status(400).json({
                error: {
                    message: 'Prompt cannot be empty',
                    type: 'invalid_request_error'
                }
            });
        }

        const responseContent = generateResponse(prompt, model);

        const response = {
            id: `cmpl-${Date.now()}`,
            object: 'text_completion',
            created: Math.floor(Date.now() / 1000),
            model: model,
            choices: [{
                text: responseContent,
                index: 0,
                logprobs: null,
                finish_reason: 'stop'
            }],
            usage: {
                prompt_tokens: prompt.length,
                completion_tokens: responseContent.length,
                total_tokens: prompt.length + responseContent.length
            }
        };

        res.json(response);

    } catch (error) {
        console.error('Error in completion:', error);
        res.status(500).json({
            error: {
                message: 'Internal server error',
                type: 'server_error'
            }
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: {
            message: 'Internal server error',
            type: 'server_error'
        }
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        error: {
            message: 'Not found',
            type: 'invalid_request_error'
        }
    });
});

// Start server
app.listen(PORT, 'localhost', () => {
    console.log(`🚀 BigDaddyG Model Server running on http://localhost:${PORT}`);
    console.log(`📚 Available models:`);
    Object.entries(models).forEach(([id, info]) => {
        console.log(`   • ${id}: ${info.name}`);
    });
    console.log(`🔗 API endpoints:`);
    console.log(`   • GET  /health`);
    console.log(`   • GET  /v1/models`);
    console.log(`   • POST /v1/chat/completions`);
    console.log(`   • POST /v1/completions`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 BigDaddyG Model Server shutting down...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n🛑 BigDaddyG Model Server terminating...');
    process.exit(0);
});

module.exports = app;
