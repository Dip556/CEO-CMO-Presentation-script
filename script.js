 function toggleTele() {
    const body = document.body;
    const btn = document.getElementById('teleBtn');
    body.classList.toggle('teleprompter');
    btn.classList.toggle('active');
    btn.textContent = body.classList.contains('teleprompter') ? '⊟ Exit Teleprompter' : '⊞ Teleprompter Mode';
  }
    // document.getElementById('teleBtn').addEventListener('click', toggleTele);

    // function toggleDarkMode() { 
    //     const body = document.body;
    //     const btn = document.getElementById('darkModeBtn');
    //     body.classList.toggle('dark-mode');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
    // }
    // document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);

    // function toggleAutoScroll() {
    //     const body = document.body;
    //     const btn = document.getElementById('autoScrollBtn');
    //     body.classList.toggle('auto-scroll');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('auto-scroll') ? '⏸️ Stop Auto-Scroll' : '▶️ Start Auto-Scroll';
    // }
    // document.getElementById('autoScrollBtn').addEventListener('click', toggleAutoScroll);

    // function toggleFontSize() {
    //     const body = document.body;
    //     const btn = document.getElementById('fontSizeBtn');
    //     body.classList.toggle('large-font');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('large-font') ? 'A- Normal Font' : 'A+ Large Font';
    // }
    // document.getElementById('fontSizeBtn').addEventListener('click', toggleFontSize);

    // function toggleLineHeight() {
    //     const body = document.body;
    //     const btn = document.getElementById('lineHeightBtn');
    //     body.classList.toggle('increased-line-height');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('increased-line-height') ? '↕️ Normal Line Height' : '↕️ Increased Line Height';
    // }
    // document.getElementById('lineHeightBtn').addEventListener('click', toggleLineHeight);

    // function toggleLetterSpacing() {
    //     const body = document.body;
    //     const btn = document.getElementById('letterSpacingBtn');
    //     body.classList.toggle('increased-letter-spacing');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('increased-letter-spacing') ? 'A↔️ Normal Letter Spacing' : 'A↔️ Increased Letter Spacing';
    // }
    // document.getElementById('letterSpacingBtn').addEventListener('click', toggleLetterSpacing);

    // function toggleTextColor() {
    //     const body = document.body;
    //     const btn = document.getElementById('textColorBtn');
    //     body.classList.toggle('high-contrast-text');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('high-contrast-text') ? '🖤 Normal Text Color' : '🖤 High Contrast Text';
    // }
    // document.getElementById('textColorBtn').addEventListener('click', toggleTextColor);

    // function toggleBackgroundColor() {
    //     const body = document.body;
    //     const btn = document.getElementById('backgroundColorBtn');
    //     body.classList.toggle('high-contrast-background');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('high-contrast-background') ? '⚪ Normal Background' : '⚪ High Contrast Background';
    // }
    // document.getElementById('backgroundColorBtn').addEventListener('click', toggleBackgroundColor);

    // function toggleFontFamily() {
    //     const body = document.body;
    //     const btn = document.getElementById('fontFamilyBtn');
    //     body.classList.toggle('sans-serif-font');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('sans-serif-font') ? '🔤 Normal Font Family' : '🔤 Sans-Serif Font';
    // }
    // document.getElementById('fontFamilyBtn').addEventListener('click', toggleFontFamily);

    // function toggleTextAlignment() {    
    //     const body = document.body;
    //     const btn = document.getElementById('textAlignmentBtn');
    //     body.classList.toggle('centered-text');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('centered-text') ? '↔️ Left Align Text' : '↔️ Center Align Text';
    // }
    // document.getElementById('textAlignmentBtn').addEventListener('click', toggleTextAlignment);

    // function toggleWordSpacing() {
    //     const body = document.body;
    //     const btn = document.getElementById('wordSpacingBtn');
    //     body.classList.toggle('increased-word-spacing');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('increased-word-spacing') ? 'A↔️ Normal Word Spacing' : 'A↔️ Increased Word Spacing';
    // }
    // document.getElementById('wordSpacingBtn').addEventListener('click', toggleWordSpacing);

    // function toggleParagraphSpacing() {
    //     const body = document.body;
    //     const btn = document.getElementById('paragraphSpacingBtn');
    //     body.classList.toggle('increased-paragraph-spacing');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('increased-paragraph-spacing') ? '↕️ Normal Paragraph Spacing' : '↕️ Increased Paragraph Spacing';
    // }
    // document.getElementById('paragraphSpacingBtn').addEventListener('click', toggleParagraphSpacing);

    // function toggleHighlighting() {
    //     const body = document.body;
    //     const btn = document.getElementById('highlightingBtn');
    //     body.classList.toggle('highlighted-text');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('highlighted-text') ? '🔆 Normal Highlighting' : '🔆 Highlighted Text';
    // }
    // document.getElementById('highlightingBtn').addEventListener('click', toggleHighlighting);

    // function toggleLineNumbers() {
    //     const body = document.body;
    //     const btn = document.getElementById('lineNumbersBtn');
    //     body.classList.toggle('line-numbers');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('line-numbers') ? '🔢 Hide Line Numbers' : '🔢 Show Line Numbers';
    // }
    // document.getElementById('lineNumbersBtn').addEventListener('click', toggleLineNumbers);

    // function toggleAutoHighlight() {
    //     const body = document.body;
    //     const btn = document.getElementById('autoHighlightBtn');
    //     body.classList.toggle('auto-highlight');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('auto-highlight') ? '🔆 Disable Auto-Highlight' : '🔆 Enable Auto-Highlight';
    // }
    // document.getElementById('autoHighlightBtn').addEventListener('click', toggleAutoHighlight);

    // function toggleMirrorMode() {
    //     const body = document.body;
    //     const btn = document.getElementById('mirrorModeBtn');
    //     body.classList.toggle('mirror-mode');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('mirror-mode') ? '🔄 Disable Mirror Mode' : '🔄 Enable Mirror Mode';
    // }
    // document.getElementById('mirrorModeBtn').addEventListener('click', toggleMirrorMode);

    // function toggleReadingGuide() {
    //     const body = document.body;
    //     const btn = document.getElementById('readingGuideBtn');
    //     body.classList.toggle('reading-guide');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('reading-guide') ? '📖 Hide Reading Guide' : '📖 Show Reading Guide';
    // }   
    // document.getElementById('readingGuideBtn').addEventListener('click', toggleReadingGuide);

    // function toggleCustomCSS() {
    //     const body = document.body;
    //     const btn = document.getElementById('customCSSBtn');
    //     body.classList.toggle('custom-css');
    //     btn.classList.toggle('active');
    //     btn.textContent = body.classList.contains('custom-css') ? '🎨 Disable Custom CSS' : '🎨 Enable Custom CSS';
    // }
    // document.getElementById('customCSSBtn').addEventListener('click', toggleCustomCSS);


    