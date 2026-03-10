/**
 * AI Urdu Creative Hub - Futuristic Dark Mode Scripts
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Navigation Highlight on Scroll --- */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
        
        // Header blur effect on scroll
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(4, 8, 20, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0,210,255,0.1)';
        } else {
            header.style.background = 'rgba(4, 8, 20, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    /* --- Tool 1: AI Prompt Generator Simulation --- */
    const generatePromptBtn = document.getElementById('generate-prompt-btn');
    const englishOutput = document.getElementById('english-output');
    const copyBtn = document.getElementById('copy-prompt-btn');
    
    if(generatePromptBtn) {
        generatePromptBtn.addEventListener('click', async () => {
            const inputVal = document.getElementById('urdu-input').value.trim();
            
            if(!inputVal) {
                alert('براہ کرم پہلے اردو میں تفصیل لکھیں۔');
                return;
            }
            
            // Loading State - Futuristic Glow
            englishOutput.innerHTML = '<span style="color:var(--primary-glow)"><i class="fa-solid fa-circle-notch fa-spin"></i> Initializing Neural Network...</span>';
            generatePromptBtn.disabled = true;
            generatePromptBtn.style.opacity = '0.5';
            
            // Connect to ai-api-hub.js
            try {
                const response = await window.AI_Services.generateEnglishPrompt(inputVal);
                
                englishOutput.innerHTML = response.prompt;
                englishOutput.style.color = '#fff';
                englishOutput.style.textShadow = '0 0 5px rgba(255,255,255,0.5)';
                
            } catch (error) {
                englishOutput.innerHTML = '<span style="color:#ff4444">Connection Failed.</span>';
            } finally {
                generatePromptBtn.disabled = false;
                generatePromptBtn.style.opacity = '1';
                generatePromptBtn.innerHTML = 'Regenerate <i class="fa-solid fa-rotate-right"></i>';
            }
        });
    }

    if(copyBtn) {
        copyBtn.addEventListener('click', () => {
            const textToCopy = englishOutput.innerText;
            if(textToCopy.includes('Output Window') || textToCopy.includes('Initializing')) return;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalHtml = copyBtn.innerHTML;
                copyBtn.innerHTML = 'Copied!';
                copyBtn.style.borderColor = '#00f0ff';
                copyBtn.style.color = '#00f0ff';
                setTimeout(() => {
                    copyBtn.innerHTML = originalHtml;
                    copyBtn.style.borderColor = '';
                    copyBtn.style.color = '';
                }, 2000);
            });
        });
    }

    /* --- Tool 2: Video Dubbing Simulation --- */
    const uploadArea = document.getElementById('upload-area');
    const videoFile = document.getElementById('video-file');
    const dubBtn = document.getElementById('dub-video-btn');
    const progressContainer = document.getElementById('dub-progress');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if(uploadArea && videoFile) {
        uploadArea.addEventListener('click', () => videoFile.click());
        
        videoFile.addEventListener('change', (e) => {
            if(e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                uploadArea.innerHTML = `<i class="fa-solid fa-file-video" style="font-size:3rem; color:var(--accent-color); margin-bottom:15px; filter: drop-shadow(0 0 10px var(--accent-color));"></i>
                                        <h3 class="en-text" style="color:#fff">${fileName}</h3>
                                        <p class="en-text" style="color:var(--accent-color)">Ready for processing</p>`;
                uploadArea.style.borderColor = 'var(--accent-color)';
            }
        });
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        uploadArea.addEventListener('drop', (e) => {
            if(e.dataTransfer.files.length) {
                videoFile.files = e.dataTransfer.files;
                const event = new Event('change');
                videoFile.dispatchEvent(event);
            }
        });
    }

    if(dubBtn && progressContainer) {
        dubBtn.addEventListener('click', async () => {
            if(!videoFile || videoFile.files.length === 0) {
                alert('ویڈیو فائل اپلوڈ کریں۔');
                return;
            }
            
            dubBtn.disabled = true;
            progressContainer.style.display = 'flex';
            
            // Connect to ai-api-hub.js
            try {
                // Mocking the progress bar fill locally while awaiting response conceptually
                let width = 0;
                const progressInterval = setInterval(() => {
                    if (width >= 90) {
                        clearInterval(progressInterval);
                    } else {
                        width += Math.random() * 10;
                        if(width > 90) width = 90;
                        progressFill.style.width = width + '%';
                        progressText.innerText = Math.round(width) + '%';
                    }
                }, 300);

                const response = await window.AI_Services.dubVideo(videoFile.files[0], 'studio_m');
                
                clearInterval(progressInterval);
                progressFill.style.width = '100%';
                progressText.innerText = '100%';
                
                dubBtn.innerHTML = 'ڈاؤن لوڈ <i class="fa-solid fa-download"></i>';
                dubBtn.classList.replace('btn-primary', 'btn-outline');
                
            } catch (error) {
                progressText.innerText = 'Error!';
                progressText.style.color = '#ff4444';
            } finally {
                dubBtn.disabled = false;
            }
        });
    }

    /* --- Tool 3: Calligraphy Simulation --- */
    const genCalBtn = document.getElementById('generate-cal-btn');
    const calOutput = document.getElementById('cal-output');
    
    if(genCalBtn && calOutput) {
        genCalBtn.addEventListener('click', async () => {
            const inputVal = document.getElementById('calligraphy-input').value.trim();
            if(!inputVal) {
                alert('براہ کرم کچھ لکھیں۔');
                return;
            }
            
            genCalBtn.innerHTML = 'Rendering... <i class="fa-solid fa-circle-notch fa-spin"></i>';
            genCalBtn.disabled = true;
            
            try {
                const response = await window.AI_Services.generateCalligraphy(inputVal, 'modern');
                
                calOutput.innerHTML = `
                    <div style="width:100%; height:100%; position:relative;">
                        <img src="/assets/img/brain.png" style="width:100%; height:100%; object-fit:contain; filter: invert(1) hue-rotate(180deg);" alt="Generated Calligraphy Placeholder">
                        <div style="position:absolute; bottom:10px; width:100%; text-align:center;">
                            <span class="en-text" style="background:rgba(0,0,0,0.7); padding:5px 15px; border-radius:15px; border:1px solid #00f0ff; color:#00f0ff; font-size:0.8rem;">Neural Render Complete</span>
                        </div>
                    </div>
                `;
                calOutput.style.background = '#000';
                calOutput.style.border = '1px solid var(--accent-color)';
                calOutput.style.boxShadow = '0 0 20px rgba(0,210,255,0.2)';
                
            } catch(e) {
                calOutput.innerHTML = '<span style="color:#ff4444">Generation Failed</span>';
            } finally {
                genCalBtn.innerHTML = 'ری-جنریٹ <i class="fa-solid fa-rotate-right"></i>';
                genCalBtn.disabled = false;
            }
        });
    }
});
