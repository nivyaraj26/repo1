
const ExcelJS = require('exceljs');

async function readExcelData() {

    // Create a new workbook
    const workbook = new ExcelJS.Workbook();

    // Read the Excel file
    await workbook.xlsx.readFile('C:/Users/nivya/Downloads/Obsqura Testing.xlsx');

    // Access the worksheet
    const worksheet = workbook.getWorksheet('Sheet1');

    // Check whether the worksheet exists
    if (!worksheet) {
        console.log('Sheet1 not found!');
        return;
    }
   // Iterate through each row
    worksheet.eachRow((row, rowNumber) => {

        console.log(`Row ${rowNumber}:`);

        // Iterate through each cell
        row.eachCell((cell, colNumber) => {

            console.log(`Column ${colNumber}: ${cell.value}`);

        });
    });
}

// Call the function
readExcelData();
