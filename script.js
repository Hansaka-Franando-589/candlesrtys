document.addEventListener('DOMContentLoaded', () => {
    const flame = document.getElementById('flame');
    const candle = document.getElementById('candle');

    // Function to update the candle's state
    function updateCandleState() {
        const isCandleOn = localStorage.getItem('candleState') === 'on';
        if (isCandleOn) {
            flame.classList.add('on');
            candle.classList.add('on');
        } else {
            flame.classList.remove('on');
            candle.classList.remove('on');
        }
    }

    // Initial state check
    updateCandleState();

    // Listen for storage changes from the switch panel
    window.addEventListener('storage', updateCandleState);
});