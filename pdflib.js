const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs');

async function createPDFWithForm() {
    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 400]);
    const form = pdfDoc.getForm();

    // Add a label for the text field
    page.drawText('Name:', {
        x: 50,
        y: 320,
        size: 12,
        color: rgb(0, 0, 0),
    });

    // Add a text field
    const nameField = form.createTextField('name');
    nameField.addToPage(page, { x: 50, y: 300, width: 200, height: 20 });

    // Add a label for the checkbox
    page.drawText('Task 1:', {
        x: 80,
        y: 255,
        size: 12,
        color: rgb(0, 0, 0),
    });

    // Add a checkbox
    const checkbox = form.createCheckBox('task1');
    checkbox.addToPage(page, { x: 50, y: 250, width: 20, height: 20 });

    // Save the PDF and write it to a file
    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('form_with_labels.pdf', pdfBytes);

    console.log('PDF with labeled form fields created.');
}

createPDFWithForm();
