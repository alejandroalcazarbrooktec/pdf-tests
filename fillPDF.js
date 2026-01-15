const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function fillPdfFields() {
  // Load the PDF with editable fields
  const existingPdfBytes = fs.readFileSync('input.pdf');

  // Load a PDFDocument from the existing PDF bytes
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  // Get the form object of the PDF
  const form = pdfDoc.getForm();

  // Fill in the fields
  form.getTextField('input_1').setText('Hello');
  form.getTextField('input_2').setText('Hello');
  form.getTextField('input_3').setText('Hello');

  // Serialize the PDF to bytes and save it
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync('output.pdf', pdfBytes);

  console.log('PDF fields filled successfully!');
}

fillPdfFields().catch(console.error);
