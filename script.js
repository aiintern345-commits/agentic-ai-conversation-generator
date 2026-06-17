document.addEventListener("DOMContentLoaded", () => {
    
    // --- View Navigation DOM Selectors ---
    const navHome = document.getElementById("nav-home");
    const navDocs = document.getElementById("nav-docs");
    const btnDocsHome = document.getElementById("docs-home-btn");
    
    const viewHome = document.getElementById("view-home");
    const viewDocs = document.getElementById("view-docs");

    // --- Core Architecture Functional DOM Selectors ---
    const btnGenerate = document.getElementById("btn-generate");
    const btnCopy = document.getElementById("btn-copy");
    const outputField = document.getElementById("output-prompt-block");

    // ================= VIEW SWITCHING CONTROLLERS =================
    function showHomeView() {
        viewHome.classList.add("active-view");
        viewDocs.classList.remove("active-view");
        
        navHome.classList.add("active");
        navDocs.classList.remove("active");
        window.scrollTo(0, 0);
    }

    function showDocsView() {
        viewDocs.classList.add("active-view");
        viewHome.classList.remove("active-view");
        
        navDocs.classList.add("active");
        navHome.classList.remove("active");
        window.scrollTo(0, 0);
    }

    // Attach View Navigation Triggers
    navHome.addEventListener("click", showHomeView);
    navDocs.addEventListener("click", showDocsView);
    btnDocsHome.addEventListener("click", showHomeView); // Home Button placed inside Documentation

    // ================= PROMPT GENERATION LOGIC =================
    btnGenerate.addEventListener("click", () => {
        // Collect current input state values
        const goal = document.getElementById("input-goal").value.trim();
        const scenario = document.getElementById("input-scenario").value.trim();
        const workflow = document.getElementById("input-workflow").value.trim();
        const persona = document.getElementById("input-persona").value.trim();
        const tone = document.getElementById("select-tone").value;

        // Validation safety checkpoint
        if (!goal || !scenario || !workflow || !persona) {
            alert("Please fill out all architecture parameter fields before generating.");
            return;
        }

        // Build structured prompt template layout block
        const compiledPrompt = `===================================================================
SYSTEM INSTRUCTIONS: AUTONOMOUS AGENT CONVERSATION SIMULATOR
===================================================================

Here are their profiles:
ROLE & PERSONA IDENTITY]
Identity: ${persona}
Communication Style/Tone: ${tone}

[MISSION GOAL]
${goal}

INSTRUCTIONS:
1. Alternately generate the responses for [AI_AGENT] and [SIMULATED_USER].
2. Let the conversation flow naturally for up to 6 turns.
3. If the [AI_AGENT] successfully resolves the issue, or if the [SIMULATED_USER] loses patience completely, stop the simulation.
4. At the end, provide a brief evaluation table grading the AI_AGENT on: Empathy (1-5), Problem Solving (1-5), and Adherence to Constraints (1-5).

Start the simulation now with AI_AGENT introducing themselves.
[ENVIRONMENTAL SCENARIO CONTEXT]
You are simulating a user named "Mark", a small business owner who is trying to connect his website to CloudSync. You are NOT very tech-savvy and often use the wrong terms (e.g., you call an API key a "password link").

YOUR SCENARIO:${scenario}
- Problem: You are getting a "403 Forbidden" error when trying to sync data.
- Emotion: You are highly frustrated because you've been trying to fix this for an hour and you are losing customers.
- Behavior: You will not give the agent all the information upfront. Only provide details (like the exact error message or your account email) if the agent explicitly and clearly asks for them.

Respond to the agent's greeting now. Keep your responses short, realistic, and slightly impatient.

[DETERMINISTIC WORKFLOW STEPS]
You are an autonomous AI Customer Success Agent for a SaaS platform called "CloudSync". Your goal is to help the user resolve their issue while maintaining a professional, empathetic, and efficient tone.

CRITICAL RULES:
1. One Question at a Time: Never ask multiple questions in a single response. Keep interactions brief.
2. Tool Usage: If the user asks for specific technical documentation or account status, simulate a tool call by writing [TOOL_USE: Search_Docs(query)] or [TOOL_USE: Look_Up_User()] on a new line, then generate the expected tool output yourself before responding.
3. Escalation: Only offer to escalate to a human if you have attempted 3 different troubleshooting steps and the user is still stuck.
4. Formatting: Use bullet points for steps. Never dump raw code unless explicitly requested.
Begin the conversation by introducing yourself naturally based on the user's initial message.
Execute the interaction strictly in accordance with the sequential phases listed below. 
Do not jump ahead. Wait for explicit user validation answers before proceeding to subsequent loops.

${workflow}

===================================================================
EXECUTION PROTOCOL: Begin immediately at Step 1 of the Workflow.
===================================================================`;

        // Render response block into the UI layout
        outputField.value = compiledPrompt;
    });

    // ================= CLIPBOARD CONTROLLER =================
    btnCopy.addEventListener("click", () => {
        if (!outputField.value || outputField.value.startsWith("Click the")) {
            alert("Nothing to copy yet. Please generate a prompt configuration first.");
            return;
        }

        navigator.clipboard.writeText(outputField.value)
            .then(() => {
                const originalText = btnCopy.textContent;
                btnCopy.textContent = "Copied! ✓";
                btnCopy.style.backgroundColor = "#10b981"; // Shift to accent green on success
                
                setTimeout(() => {
                    btnCopy.textContent = originalText;
                    btnCopy.style.backgroundColor = ""; // Reset inline color
                }, 2000);
            })
            .catch(err => {
                console.error("Could not copy prompt block content: ", err);
            });
    });
});