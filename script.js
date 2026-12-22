(() => {
    const email = 'brice' + '@' + 'daknet' + '.org';
    const me = document.getElementById('me');
    const speechBubble = document.getElementById('speech-bubble');
    const copyStatus = document.getElementById('copy-status');

    document.querySelectorAll('a.button').forEach((button) => {
        const container = button.parentElement;
        const addHover = () => container.classList.add('hover');
        const removeHover = () => container.classList.remove('hover');

        button.addEventListener('mouseenter', addHover);
        button.addEventListener('mouseleave', removeHover);
        button.addEventListener('focus', addHover);
        button.addEventListener('blur', removeHover);
    });

    const showSpeechBubble = () => speechBubble.classList.remove('hidden');
    const hideSpeechBubble = () => speechBubble.classList.add('hidden');

    me.addEventListener('mouseenter', showSpeechBubble);
    me.addEventListener('mouseleave', hideSpeechBubble);
    me.addEventListener('focus', showSpeechBubble);
    me.addEventListener('blur', hideSpeechBubble);

    me.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(email);
            copyStatus.textContent = 'Email address copied to clipboard.';
        } catch (error) {
            copyStatus.textContent = 'Unable to copy the email address automatically.';
        }
    });
})();
