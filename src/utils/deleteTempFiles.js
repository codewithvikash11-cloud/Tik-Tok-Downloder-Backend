const fs = require('fs/promises');
const path = require('path');

const deleteTempFile = async (filePath) => {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error(`Failed to delete temp file ${filePath}:`, error.message);
    }
  }
};

const scheduleTempFileDeletion = (filePath, delayMs = 5 * 60 * 1000) => {
  setTimeout(() => {
    deleteTempFile(filePath);
  }, delayMs);
};

const ensureTempDirectory = async (tempDir) => {
  try {
    await fs.mkdir(tempDir, { recursive: true });
  } catch (error) {
    console.error(`Failed to create temp directory ${tempDir}:`, error.message);
  }
};

const cleanupOldTempFiles = async (tempDir, olderThanMs = 5 * 60 * 1000) => {
  try {
    const entries = await fs.readdir(tempDir, { withFileTypes: true });
    const now = Date.now();

    await Promise.all(
      entries.map(async (entry) => {
        if (!entry.isFile()) {
          return;
        }

        const filePath = path.join(tempDir, entry.name);
        const stats = await fs.stat(filePath);

        if (now - stats.mtimeMs > olderThanMs) {
          await deleteTempFile(filePath);
        }
      })
    );
  } catch (error) {
    console.error('Failed cleanup old temp files:', error.message);
  }
};

module.exports = {
  deleteTempFile,
  scheduleTempFileDeletion,
  ensureTempDirectory,
  cleanupOldTempFiles,
};
