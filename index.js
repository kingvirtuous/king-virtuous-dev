
        // ============================================================
        // DATA FOR FILE EXPLORER
        // ============================================================
        const fileData = {
            profile: `
            <span class="comment">//  My Profile</span>

            <img src="mee.jpg" alt="King Virtuous" class="profile-img" id="profile-img-editor-js" />

            <span class="keyword">const</span> <span class="variable">developer</span> = <span class="keyword">new</span> <span class="function">Developer</span>({
              <span class="variable">name</span>: <span class="string">"King Virtuous"</span>,
              <span class="variable">role</span>: <span class="string">"Web Developer"</span>,
              <span class="variable">design</span>: <span class="string">"Graphics Designer"</span>,
              <span class="variable">location</span>: <span class="string">"FUTA, Akure, Ondo State"</span>,
              <span class="variable">experience</span>: <span class="number">5</span> <span class="string">"years"</span>
            });

            <span class="variable">developer</span>.<span class="function">addSkill</span>(<span class="string">"React"</span>);
            <span class="variable">developer</span>.<span class="function">addSkill</span>(<span class="string">"JavaScript"</span>);
            <span class="variable">developer</span>.<span class="function">addSkill</span>(<span class="string">"UI/UX Design"</span>);
            <span class="variable">developer</span>.<span class="function">addSkill</span>(<span class="string">"Brand Identity"</span>);

            <span class="variable">developer</span>.<span class="function">currentlyLearning</span>([
              <span class="string">"Node.js"</span>,
              <span class="string">"Express"</span>,
              <span class="string">"Database Architecture"</span>
            ]);


          `,

            web: `
            <span class="comment">// web-projects</span>

            <span class="cyan-text bold">📁 SnapHire AI</span>

              <span class="keyword">tech</span>: <span class="string">React, Node.js, OpenAI API, MongoDB</span>
              <span class="keyword">link</span>: <span class="string">https://snap-hire.netlify.app/</span>

            <span class="cyan-text bold">📁 Movie Watchlist</span>

              <span class="keyword">tech</span>: <span class="string">JavaScript, API Integration</span>
              <span class="keyword">link</span>: <span class="string">https://movie-watchlist-mobile.netlify.app/</span>

            <span class="cyan-text bold">📁 Nigeria University Guide</span>

              <span class="keyword">tech</span>: <span class="string">HTML, CSS, JavaScript</span>
              <span class="keyword">link</span>: <span class="string">https://allnigeriauniversityguide.netlify.app/</span>

            <span class="cyan-text bold">📁 SETML Website</span>

              <span class="keyword">tech</span>: <span class="string">HTML5, CSS3, JavaScript</span>
              <span class="keyword">link</span>: <span class="string">https://setml.netlify.app/</span>

            <span class="cyan-text bold">📁 Personal Website</span>

              <span class="keyword">tech</span>: <span class="string">HTML5, CSS3, JavaScript</span>
              <span class="keyword">link</span>: <span class="string">https://kingvirtuous.netlify.app/</span>

            <span class="cyan-text bold">📁 Calendar Check App</span>

              <span class="keyword">tech</span>: <span class="string">JavaScript, Calendar API</span>
              <span class="keyword">link</span>: <span class="string">https://calendarcheck.netlify.app/</span>

            <span class="cyan-text bold">📁 VicGraphics Portfolio</span>
            
              <span class="keyword">tech</span>: <span class="string">Graphic Design, Portfolio</span>
              <span class="keyword">link</span>: <span class="string">https://vicgraphics.netlify.app/</span>
          `,

            design: `
            <span class="comment">// My Design</span>

            <span class="pink-text bold">1. Logo Design</span>


            <span class="pink-text bold">2. Brand Identity</span>


            <span class="pink-text bold">3. Marketing Graphics</span>


            <span class="pink-text bold">4. UI Concepts</span>

          `,

            skills: `
            <span class="comment">// My Skills</span>

            {
              <span class="variable">"web_development"</span>: {
                <span class="string">"advanced"</span>: [
                  <span class="string">"HTML"</span>,
                  <span class="string">"CSS"</span>,
                  <span class="string">"JavaScript"</span>,
                  <span class="string">"React"</span>
                ],
                <span class="string">"familiar"</span>: [
                  <span class="string">"Next.js"</span>,
                  <span class="string">"Tailwind CSS"</span>
                ]
              },
              <span class="variable">"design"</span>: {
                <span class="string">"tools"</span>: [
                  <span class="string">"Figma"</span>,
                  <span class="string">"Adobe Photoshop"</span>,
                  <span class="string">"Canva"</span>
                ],
                <span class="string">"expertise"</span>: [
                  <span class="string">"Logo Design"</span>,
                  <span class="string">"Brand Identity"</span>,
                  <span class="string">"Marketing Graphics"</span>
                ]
              },
              <span class="variable">"currently_learning"</span>: [
                <span class="string">"Node.js"</span>,
                <span class="string">"Express"</span>,
                <span class="string">"MongoDB"</span>,
                <span class="string">"Authentication"</span>
              ]
            }
          `,

            factors: `
            <span class="comment">// What sets King Virtuous apart</span>

            <span class="keyword">const</span> <span class="variable">keyFactors</span> = [
              {
                <span class="variable">factor</span>: <span class="string">"Web Development"</span>,
                <span class="variable">description</span>: <span class="string">"Building responsive, performant, and user-friendly web applications using modern frameworks and best practices."</span>
              },
              {
                <span class="variable">factor</span>: <span class="string">"Creative Design"</span>,
                <span class="variable">description</span>: <span class="string">"Crafting visual identities, logos, and marketing materials that communicate brand stories effectively."</span>
              },
              {
                <span class="variable">factor</span>: <span class="string">"Problem Solving"</span>,
                <span class="variable">description</span>: <span class="string">"Breaking down complex challenges into actionable solutions with a logical and creative approach."</span>
              },
              {
                <span class="variable">factor</span>: <span class="string">"Full Stack Growth"</span>,
                <span class="variable">description</span>: <span class="string">"Actively expanding skill set into backend development, APIs, and database architecture."</span>
              }
            ];
          `,

            contact: `
            <span class="comment">// Get in touch with me</span>

            <span class="cyan-text">📧 Email</span>
            <span class="string">kingvirtuous08@gmail.com</span>

            <span class="cyan-text">📱 Phone</span>
            <span class="string">+234 (0) 913 780 7315</span>

            <span class="cyan-text">📍 Location</span>
            <span class="string">FUTA, Akure, Ondo State</span>

            <span class="cyan-text"> GitHub</span>
            <span class="string">github.com/kingvirtuous</span>

            <span class="cyan-text"> Twitter/X</span>
            <span class="string">x.com/laughcough</span>

            <span class="cyan-text"> LinkedIn</span>
            <span class="string">linkedin.com/in/a-oluwaseyi-olugbile</span>

            <span class="cyan-text"> Instagram</span>
            <span class="string">instagram.com/kingvirtuousadesayo</span>

            <span class="cyan-text"> Facebook</span>
            <span class="string">facebook.com/profile.php?id=100078670410545</span>

            <span class="cyan-text"> WhatsApp</span>
            <span class="string">wa.me/2349137807315</span>

            <span class="comment"># Open to jobs and freelance projects.</span>
            <span class="comment"># Let's build something amazing together.</span>
          `
        };

        // ============================================================
        // DOM REFS
        // ============================================================
        const bootScreen = document.getElementById('boot-screen');
        const workspace = document.getElementById('workspace');
        const editorContent = document.getElementById('editor-content');
        const fileItems = document.querySelectorAll('.file-item');
        const fileTabLabel = document.querySelector('.file-tab .active-tab');
        const terminalInput = document.getElementById('terminal-input');
        const terminal = document.getElementById('terminal');

        // ============================================================
        // BOOT SEQUENCE
        // ============================================================
        const bootLines = document.querySelectorAll('#boot-log .line');
        bootLines.forEach((line, i) => {
            setTimeout(() => {
                line.style.opacity = '1';
                line.style.transform = 'translateY(0)';
            }, 200 + i * 260);
        });

        setTimeout(() => {
            bootScreen.classList.add('hidden');
            workspace.classList.add('visible');
            setTimeout(() => terminalInput.focus(), 400);
        }, 200 + bootLines.length * 260 + 700);

        // ============================================================
        // FILE SWITCHING
        // ============================================================
        function switchFile(fileKey, fileName) {
            fileItems.forEach(el => el.classList.remove('active'));
            const activeEl = document.querySelector(`.file-item[data-file="${fileKey}"]`);
            if (activeEl) activeEl.classList.add('active');

            fileTabLabel.textContent = `📄 ${fileName}`;
            editorContent.innerHTML = fileData[fileKey] || `<span class="comment">// File not found</span>`;

            // Ensure profile image shows
            if (fileKey === 'profile') {
                const img = document.getElementById('profile-img-editor-js');
                if (img) img.src = 'mee.jpg';
            }

            // Terminal feedback
            const line = document.createElement('div');
            line.innerHTML =
                `<span class="term-green">➜</span> <span class="term-cyan">~</span> Opened <span class="term-pink">${fileName}</span>`;
            terminal.insertBefore(line, terminal.lastElementChild);
            terminal.scrollTop = terminal.scrollHeight;
        }

        fileItems.forEach(item => {
            item.addEventListener('click', () => {
                const key = item.dataset.file;
                const label = item.querySelector('.label')?.textContent || key;
                switchFile(key, label);
            });
        });

        // ============================================================
        // TERMINAL COMMANDS
        // ============================================================
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = terminalInput.value.trim();
                terminalInput.value = '';

                const line = document.createElement('div');
                line.innerHTML =
                    `<span class="term-green">➜</span> <span class="term-cyan">~</span> <span style="color:var(--text-muted);">$</span> ${cmd}`;
                terminal.insertBefore(line, terminal.lastElementChild);

                let response = '';

                const fileMap = {
                    'profile': ['profile', 'about', 'me'],
                    'web': ['web', 'projects', 'dev'],
                    'design': ['design', 'creative', 'art'],
                    'skills': ['skills', 'tech'],
                    'factors': ['factors', 'key', 'keys'],
                    'contact': ['contact', 'email', 'social']
                };

                const found = Object.entries(fileMap).find(([key, aliases]) =>
                    aliases.includes(cmd) || cmd === key
                );

                if (found) {
                    const [key, aliases] = found;
                    const label = document.querySelector(`.file-item[data-file="${key}"] .label`)?.textContent || key;
                    switchFile(key, label);
                    response = `Opened ${label}.`;
                } else if (cmd === 'help' || cmd === '?') {
                    response =
                        'Commands: profile, web, design, skills, factors, contact, clear, scroll (scrolls down)';
                } else if (cmd === 'clear') {
                    while (terminal.children.length > 1) {
                        terminal.removeChild(terminal.firstChild);
                    }
                    response = 'Terminal cleared.';
                } else if (cmd === 'scroll') {
                    document.getElementById('portfolio-sections').scrollIntoView({ behavior: 'smooth' });
                    response = 'Scrolling to portfolio...';
                } else if (cmd === '') {
                    response = '';
                } else {
                    response = `Unknown command: "${cmd}". Type "help" for options.`;
                }

                if (response) {
                    const respLine = document.createElement('div');
                    respLine.innerHTML = `<span style="color:var(--text-muted);">  ${response}</span>`;
                    terminal.insertBefore(respLine, terminal.lastElementChild);
                }

                terminal.scrollTop = terminal.scrollHeight;
            }
        });

        // ============================================================
        // KEYBOARD SHORTCUTS
        // ============================================================
        document.addEventListener('keydown', (e) => {
            const files = ['profile', 'web', 'design', 'skills', 'factors', 'contact'];
            if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
                e.preventDefault();
                const idx = parseInt(e.key) - 1;
                if (files[idx]) {
                    const label = document.querySelector(`.file-item[data-file="${files[idx]}"] .label`)?.textContent ||
                        files[idx];
                    switchFile(files[idx], label);
                }
            }
            if (e.ctrlKey && e.key === 'ArrowDown') {
                e.preventDefault();
                document.getElementById('portfolio-sections').scrollIntoView({ behavior: 'smooth' });
            }
        });

        // ============================================================
        // CLICK TO FOCUS TERMINAL
        // ============================================================
        document.addEventListener('click', () => {
            if (document.getElementById('vscode-landing')) {
                terminalInput.focus();
            }
        });


       
        setTimeout(() => {
            const img = document.querySelector('#editor-content img');
            if (img) img.src = 'mee.jpg';
        }, 100);
    