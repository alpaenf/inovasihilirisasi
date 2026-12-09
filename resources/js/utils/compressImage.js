/**
 * Compress and resize an image file in the browser before uploading.
 * Prevents PHP upload_max_filesize (commonly 2MB on production servers) 422 errors
 * and dramatically speeds up uploads on mobile or slow connections.
 */
export async function compressImage(
  file,
  {
    maxWidth = 1600,
    maxHeight = 1600,
    quality = 0.84,
    maxSizeBytes = 1.4 * 1024 * 1024,
  } = {}
) {
  if (!file || !file.type) return file;

  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file;
  }

  if (!file.type.startsWith('image/')) {
    return file;
  }

  try {
    const imgSource = await loadImageSource(file);
    const origWidth = imgSource.width;
    const origHeight = imgSource.height;

    const renderToBlob = async (targetMaxW, targetMaxH, q) => {
      const ratio = Math.min(targetMaxW / origWidth, targetMaxH / origHeight, 1);
      const width = Math.max(1, Math.round(origWidth * ratio));
      const height = Math.max(1, Math.round(origHeight * ratio));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(imgSource, 0, 0, width, height);

      let blob = await canvasToBlob(canvas, 'image/webp', q);
      let mime = 'image/webp';
      let ext = 'webp';

      if (!blob || blob.type !== 'image/webp') {
        blob = await canvasToBlob(canvas, 'image/jpeg', q);
        mime = 'image/jpeg';
        ext = 'jpg';
      }

      return { blob, mime, ext };
    };

    let result = await renderToBlob(maxWidth, maxHeight, quality);

    if (result.blob && result.blob.size > maxSizeBytes) {
      result = await renderToBlob(Math.min(maxWidth, 1280), Math.min(maxHeight, 1280), 0.72);
    }

    if (result.blob && result.blob.size > maxSizeBytes) {
      result = await renderToBlob(1000, 1000, 0.6);
    }

    if (typeof imgSource.close === 'function') {
      imgSource.close();
    }

    if (!result.blob) {
      return file;
    }

    if (file.size <= maxSizeBytes && result.blob.size >= file.size) {
      return file;
    }

    const baseName = (file.name || 'photo').replace(/\.[^.]+$/, '');
    return new File([result.blob], `${baseName}.${result.ext}`, {
      type: result.mime,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

async function loadImageSource(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch {
      try {
        return await createImageBitmap(file);
      } catch {
        // Fallback to HTMLImageElement below
      }
    }
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}
