const FILE_ID = "15xo-1sWL3mRj5jti6bz6SzlBFd5fZZFg";

export const resumeConfig = {
  // /preview embeds in an iframe; /view is the shareable link
  embedUrl: `https://drive.google.com/file/d/${FILE_ID}/preview`,
  url: `https://drive.google.com/file/d/${FILE_ID}/view`,
  // redirects to Drive's attachment endpoint, so the browser downloads the
  // PDF without navigating away from the site
  downloadUrl: `https://drive.google.com/uc?export=download&id=${FILE_ID}`,
};
