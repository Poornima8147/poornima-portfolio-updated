import { PERSONAL_INFO } from '../data/portfolioData';

export async function downloadResume(): Promise<void> {
  const filename = PERSONAL_INFO.resumeFilename || 'Poornima_A_Resume.pdf';
  const resumeUrl = PERSONAL_INFO.resumeUrl || '/resume.pdf';

  try {
    const response = await fetch(resumeUrl, { credentials: 'same-origin' });
    if (!response.ok) {
      throw new Error(`Failed to fetch resume: ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const header = new TextDecoder().decode(buffer.slice(0, 5));

    if (!header.startsWith('%PDF')) {
      throw new Error('Fetched file is not a valid PDF');
    }

    const blob = new Blob([buffer], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  } catch {
    const fallbackLink = document.createElement('a');
    fallbackLink.href = resumeUrl;
    fallbackLink.download = filename;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  }
}
