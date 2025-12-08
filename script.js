document.addEventListener('DOMContentLoaded', function () {
    const chatPage = document.getElementById('chat-page');
    const openChatBtn = document.getElementById('open-chat-btn');
    const heroChatBtn = document.getElementById('hero-chat-btn');
    const closeChatBtn = document.getElementById('close-chat');
    const overlay = chatPage ? chatPage.querySelector('.chat-page-overlay') : null;

    function openChat(e) {
        if (e) e.preventDefault();
        if (chatPage) {
            chatPage.style.display = 'block';
        }
    }

    function closeChat(e) {
        if (e) e.preventDefault();
        if (chatPage) {
            chatPage.style.display = 'none';
        }
    }

    if (openChatBtn) openChatBtn.addEventListener('click', openChat);
    if (heroChatBtn) heroChatBtn.addEventListener('click', openChat);
    if (closeChatBtn) closeChatBtn.addEventListener('click', closeChat);
    if (overlay) overlay.addEventListener('click', closeChat);

    // Daily tips
    const tips = [
        "Pause for 60 seconds, close your eyes, and just notice your breath. One minute of awareness can reset your whole day.",
        "You don’t have to fix every thought. Sometimes just noticing it and letting it pass is enough.",
        "Your worth is not measured by your productivity. Rest is also progress.",
        "Try a 4-4-4-4 box breath: inhale 4, hold 4, exhale 4, hold 4. Repeat 5 times.",
        "Name what you feel: 'I feel anxious', 'I feel tired'. Naming emotions reduces their intensity."
    ];
    const tipEl = document.getElementById('daily-tip-text');
    if (tipEl) {
        const idx = new Date().getDate() % tips.length;
        tipEl.textContent = tips[idx];
    }

    // Footer year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Simple mobile nav toggle
    const menuIcon = document.querySelector('.menu-icon');
    const navLinks = document.querySelector('.nav-links');
    if (menuIcon && navLinks) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('nav-open');
        });
    }
});
