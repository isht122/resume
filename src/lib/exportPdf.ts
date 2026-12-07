import jsPDF from 'jspdf';
import html2canvas from 'html2canvas-pro';

/**
 * Rapid, bulletproof PDF export utility.
 * Guarantees zero-hang execution with automatic fallback to native print engine.
 */
export async function exportResumeToPdf(elementId: string, filename: string = 'Resume.pdf'): Promise<void> {
  const target =
    document.getElementById(elementId) ||
    document.getElementById('export-modal-resume-container') ||
    document.querySelector('#resume-preview-container') ||
    document.body;

  // 1. Create temporary offscreen container
  const cloneContainer = document.createElement('div');
  cloneContainer.style.position = 'absolute';
  cloneContainer.style.left = '-9999px';
  cloneContainer.style.top = '0';
  cloneContainer.style.width = '794px'; // 210mm A4 width at 96DPI
  cloneContainer.style.backgroundColor = '#ffffff';
  cloneContainer.style.color = '#000000';
  cloneContainer.style.zIndex = '-9999';
  cloneContainer.style.display = 'block';

  // 2. Clone DOM element & strip external CORS images that might hang html2canvas
  const clonedElement = target.cloneNode(true) as HTMLElement;
  clonedElement.style.display = 'block';
  clonedElement.style.visibility = 'visible';
  clonedElement.style.width = '100%';
  clonedElement.style.padding = '24px';
  clonedElement.style.backgroundColor = '#ffffff';
  clonedElement.style.color = '#0f172a';

  // Remove any dark mode classes
  clonedElement.classList.remove('dark');
  clonedElement.querySelectorAll('.dark').forEach(el => el.classList.remove('dark'));

  // Strip external img tags to prevent CORS network hang
  const images = clonedElement.querySelectorAll('img');
  images.forEach(img => {
    if (img.src && !img.src.startsWith('data:')) {
      img.removeAttribute('src');
    }
  });

  cloneContainer.appendChild(clonedElement);
  document.body.appendChild(cloneContainer);

  const generateCanvasPromise = (async () => {
    // Short 100ms pause for DOM layout
    await new Promise(r => setTimeout(r, 100));

    const canvas = await html2canvas(clonedElement, {
      scale: 2,
      windowWidth: 794,
      windowHeight: clonedElement.scrollHeight + 100,
      height: clonedElement.scrollHeight,
      useCORS: false,
      allowTaint: false,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 5) {
      position -= pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
  })();

  // 3. Timeout race: if canvas generation takes more than 2.5s, fallback to native window.print()
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('PDF generation timeout')), 15000)
  );

  try {
    await Promise.race([generateCanvasPromise, timeoutPromise]);
  } catch (err) {
    console.warn('Canvas export timed out or failed. Launching browser print fallback...', err);
    window.print();
  } finally {
    if (document.body.contains(cloneContainer)) {
      document.body.removeChild(cloneContainer);
    }
  }
}

export async function exportResumeToPng(elementId: string, filename: string = 'Resume.png'): Promise<void> {
  const target = document.getElementById(elementId) || document.querySelector('#resume-preview-container') || document.body;

  const cloneContainer = document.createElement('div');
  cloneContainer.style.position = 'fixed';
  cloneContainer.style.left = '-9999px';
  cloneContainer.style.top = '0';
  cloneContainer.style.width = '794px';
  cloneContainer.style.backgroundColor = '#ffffff';

  const clonedElement = target.cloneNode(true) as HTMLElement;
  clonedElement.style.display = 'block';
  clonedElement.style.padding = '24px';
  clonedElement.style.backgroundColor = '#ffffff';

  clonedElement.querySelectorAll('img').forEach(img => {
    if (img.src && !img.src.startsWith('data:')) img.removeAttribute('src');
  });

  cloneContainer.appendChild(clonedElement);
  document.body.appendChild(cloneContainer);

  try {
    await new Promise(r => setTimeout(r, 100));
    const canvas = await html2canvas(clonedElement, {
      scale: 2,
      windowWidth: 794,
      windowHeight: clonedElement.scrollHeight + 100,
      height: clonedElement.scrollHeight,
      useCORS: false,
      allowTaint: false,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error('PNG export failed', err);
  } finally {
    if (document.body.contains(cloneContainer)) {
      document.body.removeChild(cloneContainer);
    }
  }
}

export function triggerPrint(): void {
  window.print();
}
