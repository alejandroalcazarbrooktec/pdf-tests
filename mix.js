const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');

async function createPDFFromDefinition(definition, outputPath) {
    const pdfDoc = await PDFDocument.create();
    let page = pdfDoc.addPage([600, 800]); // A standard page size
    const form = pdfDoc.getForm();

    // Constants
    const FONT_SIZE = 12;
    const LINE_HEIGHT = 20;
    const MARGIN = 50;
    const INPUT_CHAR_WIDTH = 7; // Approximate width of one character in points
    const INPUT_HEIGHT = FONT_SIZE + 6; // Input field height
    const INPUT_OFFSET_Y = 5; // Offset for input field
    const MAX_WIDTH = 500; // Max text width
    let cursorY = 750; // Start position from the top of the page
    let index = 0;

    // Function to split text into lines
    const splitText = (text, maxWidth, font) => {
        const words = text.split(' ');
        const lines = [];
        let line = '';

        words.forEach((word) => {
            const testLine = line ? `${line} ${word}` : word;
            const textWidth = font.widthOfTextAtSize(testLine, FONT_SIZE);
            if (textWidth <= maxWidth) {
                line = testLine;
            } else {
                lines.push(line);
                line = word;
            }
        });

        if (line) {
            lines.push(line);
        }

        return lines;
    };

    // Embed font
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    definition.paragraphs.forEach((paragraph) => {
        if (paragraph.type === 'text') {
            const inputs = [];
            const processedContent = paragraph.content.replace(/\{\{input\}\}/g, (match, xOffset) => {
                const formField = form.createTextField(`input_${index}`);
                index++;
                inputs.push({
                    formField,
                    x: MARGIN + xOffset,
                    y: cursorY - INPUT_HEIGHT - INPUT_OFFSET_Y,
                    width: INPUT_CHAR_WIDTH * 10,
                    height: INPUT_HEIGHT,
                });
                return ' '.repeat(23);
            });
            const lines = splitText(processedContent, MAX_WIDTH, font);
            lines.forEach((line) => {
                page.drawText(line, {
                    x: MARGIN,
                    y: cursorY,
                    size: FONT_SIZE,
                    font: font,
                    color: rgb(0, 0, 0),
                });
                cursorY -= LINE_HEIGHT;
            });

            console.log(inputs);
            inputs.forEach((input) => {
                input.formField.addToPage(page, input);
            });

            cursorY -= LINE_HEIGHT;
        }
    });

    // Save the PDF to the specified file
    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);

    console.log(`PDF created: ${outputPath}`);
}

// Example usage
const jsonDef = fs.readFileSync('mypdf.json', 'utf8');
const definition = JSON.parse(jsonDef);
createPDFFromDefinition(definition, 'output.pdf');
