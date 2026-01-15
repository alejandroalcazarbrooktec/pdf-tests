const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

async function modifyPdfWithFields(inputPdfPath, coordinatesJsonPath, outputPdfPath) {
    try {
        // Load the input PDF
        const inputPdfBytes = fs.readFileSync(inputPdfPath);
        const pdfDoc = await PDFDocument.load(inputPdfBytes);

        // Load the coordinates JSON
        const coordinates = JSON.parse(fs.readFileSync(coordinatesJsonPath, 'utf8'));

        // Create a form object
        const form = pdfDoc.getForm();

        // Get the first page of the PDF
        const page = pdfDoc.getPage(0);

        // Loop through the coordinates and add fields dynamically
        coordinates.forEach((coord) => {
            if (coord.type === 'checkbox') {
                // Add a writable checkbox
                const checkboxField = form.createCheckBox(coord.id);
                checkboxField.addToPage(page, {
                    x: coord.x,
                    y: coord.y,
                    width: coord.width,
                    height: coord.height,
                });
                checkboxField.check(); // Optional: Pre-check the checkbox
            } else if (coord.type === 'text') {
                // Add a writable text field
                const textField = form.createTextField(coord.id);
                textField.addToPage(page, {
                    x: coord.x,
                    y: coord.y,
                    width: coord.width,
                    height: coord.height,
                });
                textField.setText('Editable Text'); // Optional: Add default text
            } else {
                console.warn(`Unknown field type "${coord.type}" for id "${coord.id}"`);
            }
        });

        // Save the updated PDF to a new file
        const pdfBytes = await pdfDoc.save();
        fs.writeFileSync(outputPdfPath, pdfBytes);

        console.log('PDF successfully updated and saved as', outputPdfPath);
    } catch (error) {
        console.error('Error while modifying PDF:', error);
    }
}

// Run the function
modifyPdfWithFields('input.pdf', 'coordinates.json', 'output.pdf');
