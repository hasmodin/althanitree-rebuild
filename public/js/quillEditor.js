document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Quill with RTL text alignment
  const quill = new Quill('#editor-container', {
    theme: 'snow',
    modules: {
      toolbar: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'align': [] }],
        [{ 'direction': 'rtl' }], // Enables Quill RTL module support
        ['link', 'clean']
      ]
    }
  });

  const hiddenTextarea = document.getElementById('biography');

function formatSentencesToNewLines(htmlContent) {
  if (!htmlContent) return '';

  // Replace periods, exclamation, and Arabic question marks followed by spaces/newlines with a paragraph break
  return htmlContent
    .replace(/([.!?؟])\s+/g, '$1</p><p>') // Replace '. ' with '</p><p>'
    .replace(/^(?!<p>)/, '<p>')          // Wrap start in <p> if missing
    .replace(/(?<!<\/p>)$/, '</p>');     // Wrap end in </p> if missing
}

  // 2. Load database content into Quill on load
  if (hiddenTextarea && hiddenTextarea.value.trim() !== '') {
    const formattedHtml = formatSentencesToNewLines(hiddenTextarea.value);
    quill.clipboard.dangerouslyPasteHTML(formattedHtml);
  }

  // 3. Keep hidden textarea in sync with Quill editor changes for POST submission
  quill.on('text-change', () => {
    hiddenTextarea.value = quill.root.innerHTML;
  });
});