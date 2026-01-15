const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Load the HTML file
    const html = fs.readFileSync('template.html', 'utf8');
    await page.setContent(html);

    // Extract input coordinates and types
    const inputCoordinates = await page.evaluate(() => {
        const inputs = document.querySelectorAll('input');
        const coordinates = [];
        inputs.forEach((input, index) => {
            const rect = input.getBoundingClientRect();
            coordinates.push({
                id: `input_${index + 1}`,
                type: input.type || 'text', // Default to "text" if no type is specified
                x: rect.left,
                y: rect.top,
                width: rect.width,
                height: rect.height,
            });
        });
        return coordinates;
    });

    // Get the page size in PDF points (Puppeteer uses pixels by default)
    const pageDimensions = await page.evaluate(() => {
        return {
            width: document.documentElement.offsetWidth,
            height: document.documentElement.offsetHeight,
        };
    });

    // PDF dimensions for A4 size (points)
    const pdfWidth = 595.28;
    const pdfHeight = 841.89;

    // Calculate dynamic scaling factor for Y-coordinates
    const calculateYFactor = (yPixel) => {
        const domHeight = pageDimensions.height;
        const topFactor = 3.45; // Approximate for fields near the top
        const bottomFactor = 3.8; // Approximate for fields near the bottom
        const normalizedY = yPixel / domHeight; // Normalize Y position
        return topFactor + normalizedY * (bottomFactor - topFactor); // Linear interpolation
    };

    // Convert coordinates to PDF units
    const pdfCoordinates = inputCoordinates.map((coord) => {
        const yFactor = calculateYFactor(coord.y);
        return {
            id: coord.id,
            type: coord.type,
            x: (coord.x / pageDimensions.width) * pdfWidth,
            y: pdfHeight - (coord.y / pageDimensions.height) * pdfHeight / yFactor, // Dynamic Y-factor
            width: (coord.width / pageDimensions.width) * pdfWidth,
            height: (coord.height / pageDimensions.height) * pdfHeight / yFactor,
        };
    });

    // Write coordinates to a JSON file
    fs.writeFileSync('coordinates.json', JSON.stringify(pdfCoordinates, null, 2));

    // Generate the PDF
    await page.pdf({
        path: 'input.pdf', // Output file
        format: 'A4',
        printBackground: true, // Ensures styles are rendered
    });

    await browser.close();
    console.log('PDF and coordinates.json generated successfully.');
})();
