const fs = require('fs');
const path = require('path');

// 读取同目录下生成的 mock_data.json 并转换为 mock_data.js 供给浏览器使用
const mockDataPath = path.join(__dirname, '..', 'mock_data.json');
const outputPath = path.join(__dirname, '..', 'mock_data.js');

try {
    const mockData = JSON.parse(fs.readFileSync(mockDataPath, 'utf8'));
    const content = `window.MOCK_DATA = ${JSON.stringify(mockData, null, 2)};`;
    fs.writeFileSync(outputPath, content, 'utf8');
    console.log('Successfully wrapped mock data to:', outputPath);
} catch (err) {
    console.error('Error during wrapping data:', err);
}
