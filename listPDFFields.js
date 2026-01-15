const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function listPdfFields(pdfName) {
  // Load the PDF with editable fields
  const existingPdfBytes = fs.readFileSync(pdfName);

  // Load a PDFDocument from the existing PDF bytes
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  // Get the form object of the PDF
  const form = pdfDoc.getForm();

  // Get all fields in the form
  const fields = form.getFields();

  console.log('List of editable fields in the PDF:');
  const result = [];
  
  // Iterate and log field names
  fields.forEach((field) => {
    const name = field.getName();
    const type = field.constructor.name; // e.g., 'PDFTextField', 'PDFCheckBox'
    let content;
    if (type === 'PDFTextField') {
        content = field.getText();
    } else if (type === 'PDFCheckBox') {
        content = field.isChecked();
    } else {
        // @TODO Support other field types
        console.warn(`Unsupported field type: ${type}`);
    }
    console.log(`- Name: ${name}, Type: ${type}, Content: ${content}`);
    result.push({ name, type, content });
  });

  return result;
}

async function copyAndRandomlyEditPDF(pdfInputName, pdfOutputName, fields) {
  // Load the input PDF
  const existingPdfBytes = fs.readFileSync(pdfInputName);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  // Get the form object of the PDF
  const form = pdfDoc.getForm();

  // Iterate through fields and apply random edits
  fields.forEach(({ name, type }) => {
    const field = form.getField(name);

    if (type === 'PDFTextField') {
      // Set a random text value
      const randomText = `RandomText_${Math.floor(Math.random() * 1000)}`;
      field.setText(randomText);
    } else if (type === 'PDFCheckBox') {
      // Randomly check or uncheck the box
      const randomBool = Math.random() > 0.5;
      randomBool ? field.check() : field.uncheck();
    } else if (type === 'PDFRadioButton') {
      // Randomly select one of the options
      const options = field.getOptions();
      const randomOption = options[Math.floor(Math.random() * options.length)];
      field.select(randomOption);
    } else if (type === 'PDFDropdown') {
      // Randomly select a dropdown option
      const options = field.getOptions();
      const randomOption = options[Math.floor(Math.random() * options.length)];
      field.select(randomOption);
    } else {
      console.warn(`Unsupported field type: ${type}`);
    }
  });

  // Serialize the PDF to bytes and save it
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(pdfOutputName, pdfBytes);

  console.log(`PDF saved with random edits to: ${pdfOutputName}`);
}

const pdfName = 'editableOutput.pdf';

listPdfFields(pdfName)
  .then((fields) => copyAndRandomlyEditPDF(pdfName, 'editableOutput2.pdf', fields))
  .catch(console.error);
