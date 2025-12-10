import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class PrintInvoiceService {
    // Default CSS for the invoice
    private readonly cssStyle = `
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    @page {
        size: A4 portrait;
        margin: 0;
    }

    body {
      font-family: 'Battambang', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
    }

    .invoice-container {
      width: 100%;
      display: flex;
      flex-direction: column;
      background-color: #fff;
      height: 100%;
      page-break-after: avoid;
    }

    header, .header {
      display: flex;
      align-items: center;
    }

    .header img{
      width: 71vh;
    }

    .logo-container {
      display: flex;
      align-items: center;
      position: absolute;
      padding: 30px;
      margin-bottom: 10px;
    }

    .logo {
      width: 290px;
    }

    main {
      display: flex;
      flex-direction: column;
    }

    .title-container {
      position: relative;
      width: 100%;
      text-align: center;
    }

    .title {
      display: flex;
      flex-direction: column;
      text-align: center;
    }

    .kh-title {
      font-family: "SegoeUI", "KhmerOSBattambang" !important;
      font-size: 18px;
      font-weight: 800;
      color: #090A0A;
      margin-bottom: 5px;
    }

    .en-title {
      font-family: sans-serif;
      font-size: 19px;
      color: #72777AB2;
      font-weight: 500;
    }

    .paid {
      position: absolute;
      right: 0;
      top: 95%;
      transform: translateY(-50%);
    }

    .paid img {
        width: 13vh;
        margin-right: 10px;
    }

    .general-container {
      font-family: sans-serif;
      padding: 25px 40px;
    }

    .general-container .title {
      text-align: left;
      font-size: 16px;
      font-weight: 600;
      color: #090A0A;
    }

    .general-info {
      display: flex;
      justify-content: space-between;
      margin: 10px 0;
    }

    .info-group {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-item: flex-left;
    }

    .info-group .grid-data {
      display: flex;
      padding-bottom: 0.6rem;
    }

    .info-group .grid-data .label {
      min-width: 130px;
      padding-right: 14px;
      white-space: nowrap;
      color: #72777AB2;
      font-weight: 500;
    }

    .info-group .grid-data .value {
      flex: 1;
      font-weight: 500;
      color: #090A0A;
    }

    .item-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      border: 1px solid #0000000D;
      border-radius: 5px;
      margin-bottom: 10px;
      overflow: hidden;
      page-break-inside: avoid;
    }

    .item-table th,
    .item-table td {
      padding: 10px 20px;
      font-weight: 500;
    }

    .item-table th {
      border-bottom: 1px solid #0000000D;
      color: #72777AB2;
      text-align: left;
    }

    .item-table td {
      border-bottom: 1px solid #0000000D;
      color: #090A0A;
    }

    .item-table thead tr:first-child th:first-child {
      border-top-left-radius: 5px;
    }

    .item-table thead tr:first-child th:last-child {
      border-top-right-radius: 5px;
    }

    .item-table tbody tr:last-child td:first-child {
      border-bottom-left-radius: 5px;
    }

    .item-table tbody tr:last-child td:last-child {
      border-bottom-right-radius: 5px;
    }

    .summary {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        text-align: end;
        padding: 0 22px;
    }

    .summary .grid-data {
        display: flex;
        padding-bottom: 0.6rem;
    }

    .summary .grid-data .label {
        min-width: 185px;
        white-space: nowrap;
        color: #72777AB2;
        font-weight: 500;
        text-align: left;
    }

    .summary .grid-data .value {
        flex: 1;
        font-weight: 500;
        color: #090A0A;
    }

    .summary p {
      margin: 5px 0;
    }

    .total {
      color: #e74c3c;
      font-weight: bold;
    }
  `;

  // General Information Template
  private generateGeneralInfoSection(generalInfoGroups: IInvoiceData['generalInfo']): string {
    return `
      <div class="general-info">
        ${generalInfoGroups
          .map(infoGroup => `
            <div class="info-group">
              ${infoGroup
                .map(item => `
                  <div class="grid-data">
                    <span class="label">${item.label}</span>
                    <span class="value">: ${item.value}</span>
                  </div>
                `)
                .join('')}
            </div>
          `)
          .join('')}
      </div>
    `;
  }

  // Table Template
  private generateItemTable(columnHeaders: string[], itemRows: IInvoiceData['itemRows']): string {
    const tableHead = `
      <thead>
         <tr>
            ${columnHeaders.map(header => {
            const lowerHeader = header.toLowerCase();
            const alignStyle =
                lowerHeader === 'total' ? ' style="text-align: right;"' :
                lowerHeader === 'qty' ? ' style="text-align: center;"' : '';
            return `<th${alignStyle}>${header}</th>`;
            }).join('')}
        </tr>
      </thead>
    `;

    const tableBody = `
      <tbody>
        ${itemRows
          .map((row, rowIndex) => `
            <tr>
                ${columnHeaders.map(header => {
                const lowerHeader = header.toLowerCase();
                const alignStyle =
                    lowerHeader === 'total' ? ' style="text-align: right;"' :
                    lowerHeader === 'qty' ? ' style="text-align: center;"' : '';
                const cellValue = header === '#' ? rowIndex + 1 : row[header] ?? '';
                return `<td${alignStyle}>${cellValue}</td>`;
                }).join('')}
            </tr>
          `)
          .join('')}
      </tbody>
    `;

    return `<table class="item-table">${tableHead}${tableBody}</table>`;
  }

  // Summary Template
  private generateSummarySection(summaryItems: IInvoiceData['summary']): string {
    return `
      <div class="summary">
      <div></d>
        ${summaryItems
          .map(item => {
            const isTotal = item.label.toLowerCase() === 'total';
            const valueStyle = isTotal ? 'color: #e74c3c; font-weight: bold; font-size: 20px; ' : '';

            return `
              <div class="grid-data">
                <span class="label">${item.label} :</span>
                <span class="value" style="${valueStyle}">${item.value}</span>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }


  getInvoiceHtml(data: IInvoiceData): string {
    const generalInfoHtml = this.generateGeneralInfoSection(data.generalInfo);
    const itemTableHtml = this.generateItemTable(data.itemHeaders, data.itemRows);
    const summaryHtml = this.generateSummarySection(data.summary);

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>${this.cssStyle}</style>
        </head>
        <body>
          <div class="invoice-container">
            <header>
              <div class="header">
                <img src="images/header.svg" alt="Header" />
              </div>
              <div class="logo-container">
                <img src="images/logo.svg" alt="Logo" class="logo" />
              </div>
            </header>

            <main>
              <div class="title-container">
                <div class="title">
                  <span class="kh-title">វិក្កយបត្របង់ប្រាក់</span>
                  <span class="en-title">Invoice Payment</span>
                </div>
                <div class="paid">
                  <img src="images/paid.svg" alt="Paid" class="paid-stamp" />
                </div>
              </div>

              <div class="general-container">
                <p class="title">General Information</p>
                ${generalInfoHtml}
                ${itemTableHtml}
                ${summaryHtml}
              </div>
            </main>
          </div>
        </body>
      </html>
    `;
  }


    /**
     * Print the invoice
     * @param invoiceData Data to populate the invoice
     */
    printInvoice(invoiceData: IInvoiceData): void {
        const iframe = document.createElement('iframe');
        iframe.onload = this.setPrint.bind(this);
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.bottom = '0';
        iframe.style.left = '0';
        iframe.style.right = '0';
        iframe.style.visibility = 'hidden';
        iframe.srcdoc = this.getInvoiceHtml(invoiceData); // Use the generated HTML template
        document.body.appendChild(iframe);
    }

    /**
     * Set up the iframe for printing
     * @param e Event object
     */
    private setPrint(e: Event): void {
        const self = e.target as HTMLIFrameElement;
        (self.contentWindow as any).__container__ = self;
        self.contentWindow!.onbeforeunload = this.closePrint;
        self.contentWindow!.onafterprint = this.closePrint;
        self.contentWindow!.focus();
        self.contentWindow!.print();
    }

    /**
     * Close the iframe after printing
     * @param e Event object
     */
    private closePrint(e: Event): void {
        document.body.removeChild(
            (e.target as any).__container__ as HTMLIFrameElement
        );
    }
}

// Interface for queue data
export interface IInvoiceData {
    generalInfo: { label: string; value: string }[][];
    itemHeaders: string[];
    itemRows: { [key: string]: string | number }[];
    summary: { label: string; value: string }[];
}
