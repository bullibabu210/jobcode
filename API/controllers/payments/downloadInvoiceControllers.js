const path = require('path');
const DB = require('../../config/db');

const downloadInvoice = async (
req,
res
) => {

try {

const { id } = req.params;

console.log("Invoice ID:", id);

const [[invoice]] =
await DB.execute(
`
SELECT invoice_file
FROM invoices
WHERE id = ?
`,
[id]
);

if (!invoice) {

return res.status(404).json({
message: 'Invoice not found'
});

}

const filePath = path.join(
__dirname,
'../../',
invoice.invoice_file
);

return res.download(filePath);

} catch (error) {

console.error(error);

return res.status(500).json({
message: 'Download failed'
});

}

};

module.exports = {
    downloadInvoice
};