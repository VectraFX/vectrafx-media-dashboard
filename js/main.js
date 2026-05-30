// Studio Media Client Workspace Logic
document.addEventListener('DOMContentLoaded', () => {
    const mockPlayer = document.getElementById('mockPlayer');
    const playerAspect = document.querySelector('.player-aspect');
    const playerOverlay = document.getElementById('playerOverlay');
    const filterOverlay = document.getElementById('filterOverlay');
    const playBtn = document.getElementById('playBtn');
    
    // Toggle aspect ratio elements
    const aspectButtons = document.querySelectorAll('.aspect-btn');
    
    // Toggle filter elements
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Comment elements
    const commentForm = document.getElementById('commentForm');
    const commentTimeInput = document.getElementById('commentTime');
    const commentTextInput = document.getElementById('commentText');
    const commentsBody = document.getElementById('commentsBody');
    
    // Pipeline Steps
    const pipelineSteps = document.querySelectorAll('.pipeline .step');

    // Default configuration
    playerAspect.classList.add('ratio-16-9');
    
    // 1. Play / Pause Simulator
    let isPlaying = false;
    let timelineProgress = 25; // Default starts at 25%
    let progressInterval = null;
    const progressEl = document.querySelector('.timeline-progress');
    const timeLabelEl = document.querySelector('.time-label');

    playerOverlay.addEventListener('click', togglePlayState);

    function togglePlayState() {
        isPlaying = !isPlaying;
        if (isPlaying) {
            playBtn.textContent = '⏸';
            playerOverlay.style.background = 'rgba(0, 0, 0, 0)';
            // Fade out play button after a short delay
            setTimeout(() => {
                if (isPlaying) playBtn.style.opacity = '0';
            }, 800);
            
            // Progress Timeline Interval
            progressInterval = setInterval(() => {
                if (timelineProgress < 100) {
                    timelineProgress += 0.5;
                    progressEl.style.width = `${timelineProgress}%`;
                    timeLabelEl.textContent = `${calculateTimestamp(timelineProgress)} / 2:30`;
                } else {
                    clearInterval(progressInterval);
                    isPlaying = false;
                    timelineProgress = 0;
                    playBtn.textContent = '▶';
                    playBtn.style.opacity = '1';
                    playerOverlay.style.background = 'rgba(0, 0, 0, 0.3)';
                }
            }, 100);
        } else {
            clearInterval(progressInterval);
            playBtn.textContent = '▶';
            playBtn.style.opacity = '1';
            playerOverlay.style.background = 'rgba(0, 0, 0, 0.3)';
        }
    }

    function calculateTimestamp(percent) {
        const totalDurationSeconds = 150; // 2 minutes 30 seconds
        const currentSeconds = Math.floor((percent / 100) * totalDurationSeconds);
        const minutes = Math.floor(currentSeconds / 60);
        const seconds = currentSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    // 2. Aspect Ratio Selector
    aspectButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            aspectButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const ratio = btn.getAttribute('data-ratio');
            if (ratio === '16-9') {
                playerAspect.classList.remove('ratio-9-16');
                playerAspect.classList.add('ratio-16-9');
            } else {
                playerAspect.classList.remove('ratio-16-9');
                playerAspect.classList.add('ratio-9-16');
            }
        });
    });

    // 3. Filter Overlay Switcher
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedFilter = btn.getAttribute('data-filter');
            filterOverlay.className = 'video-filter-overlay'; // Reset class
            if (selectedFilter !== 'normal') {
                filterOverlay.classList.add(selectedFilter);
            }
        });
    });

    // 4. Timecoded Comment Creation
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const timeStamp = commentTimeInput.value.trim();
        const commentMsg = commentTextInput.value.trim();

        if (!timeStamp || !commentMsg) return;

        // Append Comment Bubble
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment';
        commentDiv.innerHTML = `
            <span class="comment-time">${escapeHtml(timeStamp)}</span>
            <div class="comment-content">
                <strong>Client:</strong> ${escapeHtml(commentMsg)}
            </div>
        `;
        
        commentsBody.appendChild(commentDiv);
        
        // Reset Inputs
        commentTimeInput.value = '';
        commentTextInput.value = '';
        
        // Scroll comments box to bottom
        commentsBody.scrollTop = commentsBody.scrollHeight;
    });

    function escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // 5. Interactive pipeline controls
    pipelineSteps.forEach(step => {
        step.addEventListener('click', () => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            
            pipelineSteps.forEach(s => {
                const sNum = parseInt(s.getAttribute('data-step'));
                s.classList.remove('active');
                if (sNum < stepNum) {
                    s.classList.add('completed');
                } else if (sNum === stepNum) {
                    s.classList.add('active');
                    s.classList.remove('completed');
                } else {
                    s.classList.remove('completed');
                }
            });
        });
    });
});
