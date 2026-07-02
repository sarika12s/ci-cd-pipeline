document.addEventListener("DOMContentLoaded", () => {
    const terminal = document.getElementById("terminal-screen");
    if (!terminal) return;

    // Simulated live vitals typing output
    const lines = [
        "Initializing secure host listener...",
        "Connecting to container socket: /var/run/docker.sock [OK]",
        "System check: Alpine Linux kernel 6.1.0-v8...",
        "Server check: Nginx Engine v1.25.0...",
        "Applying security headers and CORS blocklists...",
        "Static resources directory linked to: /usr/share/nginx/html/",
        "Docker environment vitals reading:",
        " -> CONTAINER_ID  : ng-alp-77f2",
        " -> LISTEN_PORT   : 80",
        " -> MEM_USAGE     : 4.8MB / 512MB",
        " -> CONCUR_LIMIT  : 1024 connections",
        "✓ ALL VITALS HEALTHY. Serving traffic at http://localhost:8080"
    ];

    terminal.innerHTML = "";
    let lineIdx = 0;

    function typeLine() {
        if (lineIdx < lines.length) {
            const line = document.createElement("p");
            line.className = "mb-1";
            line.innerHTML = `<span class="text-blue-400 font-bold">$</span> ` + lines[lineIdx];
            terminal.appendChild(line);
            lineIdx++;
            
            // Auto scroll down inside terminal frame
            terminal.scrollTop = terminal.scrollHeight;
            
            setTimeout(typeLine, 800);
        } else {
            // Add static flashing cursor at completion
            const cursorLine = document.createElement("p");
            cursorLine.className = "text-slate-500 flex items-center gap-1 mt-1";
            cursorLine.innerHTML = `<span>Server logging active</span><span class="w-2 h-4 bg-emerald-400 inline-block animate-pulse"></span>`;
            terminal.appendChild(cursorLine);
        }
    }

    // Delay start of terminal terminal typing slightly
    setTimeout(typeLine, 500);
});