import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve('D:/work/test/مدونة.txt');
const content = 'This is a test file with Arabic characters in the name.';

(async () => {
  try {
    // Create a file with Arabic characters in the name
    await fs.writeFile(filePath, content, 'utf8');
    console.log('File written successfully');

    // Read the file back
    const data = await fs.readFile(filePath, 'utf8');
    console.log('File read successfully:');
    console.log(data);

    // Clean up: Delete the test file
    await fs.unlink(filePath);
    console.log('File deleted successfully');
  } catch (err) {
    console.error('Error:', err);
  }
})();
