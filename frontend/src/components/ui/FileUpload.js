import React, { useEffect, useMemo, useRef, useState } from 'react';

const FileUpload = ({
  label,
  accept = '*/*',
  maxSizeMB = 10,
  mode = 'image', // 'image' | 'pdf'
  onBase64,
  preview,
  className = ''
}) => {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File exceeds ${maxSizeMB}MB`);
      e.target.value = '';
      return;
    }
    try {
      setBusy(true);
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      onBase64?.(base64, file);
      setFileName(file.name || 'uploaded-file');
    } catch (err) {
      setError('Failed to read file');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  // Stable Blob URL for PDF preview; revoked when preview changes/unmounts
  const pdfHref = useMemo(() => {
    if (mode !== 'pdf' || !preview || typeof preview !== 'string') return null;
    try {
      if (preview.startsWith('data:application/pdf')) return preview;
      const base64 = preview.includes(',') ? preview.split(',')[1] : preview;
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      return URL.createObjectURL(blob);
    } catch (_) {
      return null;
    }
  }, [mode, preview]);

  useEffect(() => {
    // Cleanup object URL if created
    if (!pdfHref || (typeof preview === 'string' && preview.startsWith('data:application/pdf'))) return;
    return () => {
      try { URL.revokeObjectURL(pdfHref); } catch (_) {}
    };
  }, [pdfHref, preview]);

  // direct download helper for PDFs
  const downloadPdf = () => {
    try {
      if (!preview || typeof preview !== 'string') return;
      if (preview.startsWith('data:application/pdf')) {
        const a = document.createElement('a');
        a.href = preview;
        a.download = fileName || 'document.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }
      const raw = preview.includes(',') ? preview.split(',')[1] : preview;
      const clean = raw.replace(/\s+/g, '');
      const byteChars = atob(clean);
      const byteNums = new Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);
      const blob = new Blob([new Uint8Array(byteNums)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName || 'document.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (_) {}
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="flex items-center space-x-3">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
        />
        {busy && <span className="text-sm text-gray-500">Uploading...</span>}
      </div>
      {fileName && !error && (
        <div className="text-sm text-gray-700">Selected: <span className="font-medium">{fileName}</span></div>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {preview && mode === 'image' && (
        <img src={preview} alt="preview" className="h-16 w-16 rounded object-cover border" />
      )}
      {preview && mode === 'pdf' && (
        <button type="button" onClick={downloadPdf} className="inline-flex items-center text-primary-600 text-sm underline">Download PDF</button>
      )}
    </div>
  );
};

export default FileUpload;


