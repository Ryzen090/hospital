import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PrintService {
    // Common CSS for all prints
    private getBaseCssStyle(type: 'invoice' | 'ticket' | 'barcode'): string {
        const commonStyles = `
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          @page {
            size: ${type === 'invoice' ? 'A4 portrait' : 'auto'};
            margin: 0;
          }
          body {
            display: flex;
            justify-content: center;
            flex-direction: ${type === 'invoice' ? 'column' : 'row'};
            align-items: ${type === 'invoice' ? 'flex-end' : 'center'};
            height: 100vh;
            margin: 0;
          }
        `;
        return commonStyles;
    }

    private readonly invoiceCssStyle = `
        /* Invoice-specific styles */
        .invoice-container {
            display: flex;
            flex-direction: column;
            background-color: #fff;
            page-break-after: avoid;
            height: 100%;
        }
        .invoice-container header,
        .invoice-container .header {
            display: flex;
            align-items: center;
        }
        .invoice-container header img,
        .invoice-container .header img {
            width: 71vh;
        }
        .logo-container {
            display: flex;
            align-items: center;
            position: absolute;
            padding: 30px;
            margin-bottom: 10px;
        }
        .logo-container .logo {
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
            margin-bottom: 5px;
        }
        .title {
            justify-content: center;
            align-items: center;
            gap: 5px;
        }
        .paid {
            position: absolute;
            top: 65%;
            right: 0;
            transform: translateY(-50%);
        }
        .paid img {
            width: 13vh;
            margin-right: 10px;
        }
        .general-container {
            font-family: "Battambang", sans-serif;
            padding: 10px 40px;
        }
        .general-container .title {
            text-align: left;
            font-size: 12px;
            font-weight: 600;
            color: #090A0A;
            margin-bottom: 10px;
        }
        .general-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
        }
        .info-group {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 9px;
        }
        .grid-data {
            display: flex;
            gap: 5px;
        }
        .grid-data .label {
            width: 120px;
            height: 10px;
            white-space: nowrap;
            font-size: 12px;
            font-weight: 400;
            color: #72777AB2;
        }
        .grid-data .value {
            font-size: 12px;
            flex: 1;
            font-weight: 500;
            color: #090A0A;
        }
        .item-table {
            width: 100%;
            margin-bottom: 10px;
            border: 1px solid #0000000D;
            border-radius: 5px;
            border-collapse: separate;
            border-spacing: 0;
            overflow: hidden;
            page-break-inside: avoid;
        }
        .item-table th,
        .item-table td {
            padding: 10px 20px;
            font-size: 12px;
            font-weight: 500;
        }
        .item-table th {
            color: #72777AB2;
            text-align: left;
            border-bottom: 1px solid #0000000D;
        }
        .item-table td {
            color: #090A0A;
            border-bottom: 1px solid #0000000D;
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
            padding: 5px 22px;
        }
        .summary .grid-data {
            display: flex;
            padding-bottom: 0.6rem;
        }
        .summary .label {
            width: 85px;
            height: 12px;
            white-space: nowrap;
            text-align: left;
            font-size: 12px;
            font-weight: 500;
            color: #72777AB2;
        }
        .summary .value {
            width: 87px;
            height: 12px;
            white-space: nowrap;
            flex: 1;
            font-size: 12px;
            font-weight: 500;
            color: #090A0A;
        }
        .summary p {
            margin: 5px 0;
        }
        .summary .total {
            font-weight: bold;
            color: #e74c3c;
        }
        .footer-container {
            padding: 90px 80px;
            text-align: center;
        }
        .signature-section {
            display: flex;
            flex-direction: column;
            text-align: center;
        }
        .signature-block {
            display: flex;
            align-items: flex-end;
            flex-direction: column;
        }
        .signature-block img {
            width: 103px;
            height: 62px;
        }
        .signature-block .label {
            font-size: 10px;
            margin-bottom: 8px;
        }
    `;

    private readonly ticketCssStyle = `
        /* Queue ticket-specific styles */
        .ticket {
            display: flex;
            flex-direction: column;
            width: 405px;
            height: 408px;
            padding: 20px 15px;
            background-color: #f9f9f9;
            text-align: center;
            box-shadow: 0 5px 30px rgba(0, 0, 0, 0.2);
            font-family: 'Battambang', sans-serif;
        }
        .header {
            margin: 10px 0;
            border-bottom: 1px solid #000;
        }
        .header .timestamp {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
        }
        .timestamp .date,
        .timestamp .time {
            font-size: 18px;
            font-weight: 400;
        }
        .queue-number {
            font-family: sans-serif;
            margin: 25px 0 30px;
        }
        .queue-number p {
            font-size: 18px;
            margin-bottom: 8px;
        }
        .queue-number span {
            font-size: 100px;
            font-weight: 700;
        }
        hr.dashed {
            border-top: 1px dashed #000;
            margin-top: 30px;
        }
        .visit-info {
            display: flex;
            justify-content: space-between;
            font-family: sans-serif;
        }
        .visit-info .visit-id,
        .visit-info .patient {
            display: flex;
            flex-direction: column;
            justify-content: center;
            text-align: center;
            padding: 25px;
            gap: 5px;
        }
        .visit-info .value {
            font-size: 22px;
            font-weight: 400;
        }
        .visit-info .label {
            font-size: 18px;
            font-weight: 400;
        }
    `;

    private readonly barcodeCssStyle = `
        .label {
            display: flex;
            flex-direction: column;
            justify-content: center;
            width: 400px;
            border: 1px solid #ccc;
            padding: 10px 15px;
            margin: auto;
            box-shadow: 0 5px 30px rgba(0, 0, 0, 0.2);
            font-family: 'Battambang', sans-serif;
        }
        .label-header {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 5px;
        }
        .patient-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 14px;
        }
        .barcode {
            text-align: center;

        }
        .barcode canvas {
            margin: 0 auto;
        }
        .footer {
            display: flex;
            justify-content: space-between;
            font-size: 14px;

        }
    `;

    /**
     * Prints the specified content.
     *
     * @param data - The data object used to populate the printable content.
     * @param type - The type of content to print: 'invoice' or 'ticket'.
     */
    print(data: any, type: 'invoice' | 'ticket' | 'barcode'): void {
        if (type === 'barcode') {
            this.printBarcode(data, type);
            return;
        }

        const style = this.getCssStyleForType(type);
        const htmlContent = this.generateHtmlContent(data, type);

        const iframe = document.createElement('iframe');
        iframe.onload = this.setPrint.bind(this);
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.bottom = '0';
        iframe.style.left = '0';
        iframe.style.right = '0';
        iframe.style.visibility = 'hidden';
        iframe.srcdoc = this.generateHtmlContentWithStyle(htmlContent, type, style);
        document.body.appendChild(iframe);
    }

    private printBarcode(data: IBarcodeData, type: any): void {
        const style = this.getCssStyleForType(type);
        const html = this.generateBarcodeHtml(data);
        const iframe = document.createElement('iframe');

        iframe.onload = () => {
            const doc = iframe.contentDocument || iframe.contentWindow?.document;
            if (!doc) return;

            const script = doc.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js';

            script.onload = () => {
                const renderScript = doc.createElement('script');
                renderScript.textContent = `
                try {
                    JsBarcode("#barcodeCanvas", "${encodeURIComponent(data.barcode)}", {
                    format: "CODE128",
                    lineColor: "#000",
                    width: 2,
                    height: 60,
                    displayValue: true
                    });
                } catch (e) {
                    console.error("Barcode generation failed:", e);
                }
                `;
                doc.body.appendChild(renderScript);

                // Focus and print
                setTimeout(() => {
                iframe.contentWindow?.focus();
                iframe.contentWindow?.print();
                }, 200);
            };

            script.onerror = (e) => {
                console.error("Failed to load JsBarcode:", e);
                alert('Failed to load barcode library.');
            };

            doc.body.appendChild(script);
        };
        // Position iframe off-screen but focusable
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.bottom = '0';
        iframe.style.left = '0';
        iframe.style.right = '0';
        iframe.style.visibility = 'hidden';
        iframe.srcdoc = this.generateHtmlContentWithStyle(html, type, style);
        document.body.appendChild(iframe);
    }

    private generateBarcodeHtml(data: IBarcodeData): string {
    return `
        <!DOCTYPE html>
        <html>
            <head>
                <style>${this.barcodeCssStyle}</style>
            </head>
            <body>
                <div class="label">
                    <div class="patient-info">
                        <div>Patient Name: <strong>${data.patientName}</strong></div>
                        <div><strong>${data.ageSex}</strong></div>
                    </div>
                    <div class="barcode">
                        <canvas id="barcodeCanvas"></canvas>
                    </div>
                    <div class="footer">
                        <div>Dr. ${data.doctorName}</div>
                        <div>${data.dateTime}</div>
                    </div>
                </div>
            </body>
        </html>
    `;
    }

    /**
     * Generates the appropriate CSS style based on the type of content.
     *
     * @param type - The type of content to generate: 'invoice' or 'ticket'.
     * @returns The corresponding CSS style as a string.
     */
    private getCssStyleForType(type: 'invoice' | 'ticket' | 'barcode'): string {
        if (type === 'invoice') return this.invoiceCssStyle;
        if (type === 'ticket') return this.ticketCssStyle;
        return this.barcodeCssStyle;
    }

    /**
     * Generates the HTML content based on the type of content.
     *
     * @param data - The data object to populate the content.
     * @param type - The type of content to generate: 'invoice' or 'ticket'.
     * @returns The generated HTML content as a string.
     */
    private generateHtmlContent(data: any, type: 'invoice' | 'ticket' | 'barcode'): string {
        if (type === 'ticket') return this.generateTicketHtml(data);
        return this.generateInvoiceHtml(data, this.generateTitleHtml(data));

    }

    private generateTitleHtml(data: any): string {
        const khTitle = data?.khTitle || '';
        const enTitle = data?.enTitle || '';
        const isInvoice = this.isInvoiceData(data);
        return isInvoice
          ? `<div class="title" style="display: flex; flex-direction: column;">
                    <span class="kh-title" style="font-family: 'Battambang'; font-size: 18px; font-weight: 700; color: #090A0A; margin-bottom: 5px;">${khTitle}</span>
                    <span class="en-title" style="font-family: sans-serif; font-size: 16px; font-weight: 500; color: #72777AB2;">${enTitle}</span>
            </div>`
          : `<div class="title" style="display: flex; flex-direction: row;">
                    <span class="kh-title" style="font-family: 'Moul'; font-size: 18px; font-weight: 400; color: #090A0A;">${khTitle} </span>
                    <span class="en-title" style="font-family: sans-serif; font-size: 18px; font-weight: 400; color: #090A0A;">/ ${enTitle}</span>
            </div>`
        ;
    }

    /**
     * Generates the HTML content for an invoice.
     *
     * @param data - The data object including general info, item headers, and rows.
     * @param showPaidAndTitle - Whether to show the paid and title sections.
     * @returns A string representing the HTML structure of the invoice.
     */
    private generateInvoiceHtml(data: any, titleHtml: string,): string {
        const generalInfoHtml = this.generateGeneralInfoSection(data.generalInfo, this.isInvoiceData(data));
        const itemTableHtml = this.generateItemTable(data.itemHeaders, data.itemRows, this.isInvoiceData(data));
        const summaryHtml = data.summary ? this.generateSummarySection(data.summary) : '';

        // Conditionally render the signature section
        const signatureHtml = !this.isInvoiceData(data) || this.isInvoiceData(data) ? this.generateSignatureSection() : '';

        return `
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
                        ${titleHtml}
                    </div>
                    <div class="general-container">
                        ${generalInfoHtml}
                        ${itemTableHtml}
                        ${summaryHtml}
                    </div>
                </main>
            </div>
            ${signatureHtml}
        `;
    }

    /**
     * Generates the HTML content for a queue ticket.
     *
     * @param data - The queue data.
     * @returns A string representing the HTML structure of the queue ticket.
     */
    private generateTicketHtml(data: any): string {
        return `
            <div class="ticket">
                <header class="header">
                    <div class="timestamp">
                        <span class="date">${data.date}</span>
                        <span class="time">${data.time}</span>
                    </div>
                </header>
                <div class="queue-number">
                    <p>Queue Number</p>
                    <span>${data.queueNumber}</span>
                </div>
                <hr class="dashed" />
                <div class="visit-info">
                    <div class="visit-id">
                        <p class="label">Visit ID</p>
                        <p class="value">${data.visitId}</p>
                    </div>
                    <div class="patient">
                        <p class="label">Patient</p>
                        <span class="value">${data.name}</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generates the general info section of the invoice.
     *
     * @param generalInfoGroups - The general info data.
     * @param showTitle - Whether to show the title.
     * @returns A string representing the HTML structure of the general info section.
     */
    private generateGeneralInfoSection(
        generalInfoGroups: { label: string; value: string }[][],
        showTitle: boolean = true
    ): string {
        if (!generalInfoGroups) return '';

        return `

                <div class="general-info">
                    ${generalInfoGroups
                    .map(
                        (infoGroup) => `
                    <div class="info-group">
                        ${infoGroup
                        .map(
                            (item) => `
                        <div class="grid-data">
                            <span class="label">${item.label}</span>
                            <span class="value">: ${item.value}</span>
                        </div>
                        `
                        )
                        .join('')}
                    </div>
                    `
                    )
                    .join('')}
                </div>
        `;
    }

    /**
     * Generates the item table section of the invoice.
     *
     * @param columnHeaders - The headers for the table columns.
     * @param itemRows - The data rows for the table.
     * @returns A string representing the HTML structure of the item table.
     */
    private generateItemTable(columnHeaders: string[], itemRows: { [key: string]: string | number }[], isInvoiceData: boolean): string {
        const tableHead = `
            <thead>
                <tr>
                ${columnHeaders
                    .map((header) => {
                    const lowerHeader = header.toLowerCase();
                    const alignStyle =
                    lowerHeader === 'total'
                        ? isInvoiceData
                            ? ' style="text-align: right;"'
                            : ' style="text-align: center;"'
                        : lowerHeader === 'qty'
                        ? ' style="text-align: center;"'
                        : '';
                    return `<th${alignStyle}>${header}</th>`;
                    })
                    .join('')}
                </tr>
            </thead>
            `;

            const tableBody = `
            <tbody>
                ${itemRows
                .map(
                    (row, rowIndex) => `
                <tr>
                    ${columnHeaders
                    .map((header) => {
                        const lowerHeader = header.toLowerCase();
                        const alignStyle =
                        lowerHeader === 'total'
                            ? ' style="text-align: center;"'
                            : lowerHeader === 'qty'
                            ? ' style="text-align: center;"'
                            : '';
                        const cellValue = header === '#' ? rowIndex + 1 : row[header] ?? '';
                        return `<td${alignStyle}>${cellValue}</td>`;
                    })
                    .join('')}
                </tr>
                `
                )
                .join('')}
            </tbody>
        `;

        return `<table class="item-table">${tableHead}${tableBody}</table>`;
    }

    /**
     * Generates the summary section of the invoice.
     *
     * @param summaryItems - The summary data.
     * @returns A string representing the HTML structure of the summary section.
     */
    private generateSummarySection(summaryItems: { label: string; value: string }[]): string {
        return `
            <div class="summary">
                ${summaryItems
                .map((item) => {
                    const isTotal = item.label.toLowerCase() === 'total';
                    const valueStyle = isTotal
                    ? 'color: #e74c3c; font-weight: bold; font-size: 16px;'
                    : '';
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

    private isInvoiceData(data: any): boolean {
        return 'summary' in data && 'itemRows' in data;
    }

    private generateSignatureSection(): string {
        return `
        <div class="footer-container">
            <div class="signature-section">
                <div class="signature-block">
                    <div class="label">ថ្ងៃទី.............ខែ...............ឆ្នាំ ២០......           </div>
                </div>
            </div>
        </div>
        `;
    }

    /**
     * Combines the HTML content with the CSS style.
     *
     * @param htmlContent - The HTML content.
     * @param type - The type of content ('invoice' or 'ticket').
     * @param style - The CSS style.
     * @returns A complete HTML invoice as a string.
     */
    private generateHtmlContentWithStyle(htmlContent: string, type: 'invoice' | 'ticket' | 'barcode', style: string): string {
        return `
            <!DOCTYPE html>
            <html>
                <head>
                    <link href="https://fonts.googleapis.com/css2?family=Moul&display=swap" rel="stylesheet">
                    <style>${this.getBaseCssStyle(type)} ${style}</style>
                </head>
                <body>
                    ${htmlContent}
                </body>
            </html>
        `;
    }

    /**
     * Set up the iframe for printing.
     * @param e Event object
     */
    private setPrint(e: Event): void {
        const iframe = e.target as HTMLIFrameElement;
        iframe.contentWindow!.onbeforeunload = (event: Event) => this.closePrint(iframe);
        iframe.contentWindow!.onafterprint = (event: Event) => this.closePrint(iframe);
        iframe.contentWindow!.focus();
        iframe.contentWindow!.print();
    }

    /**
     * Close the iframe after printing.
     * @param e Event object
     */
    private closePrint(iframe: HTMLIFrameElement): void {
        iframe.parentNode?.removeChild(iframe);
    }

}

// Interfaces for data types
export interface IInvoiceData {
  khTitle: string;
  enTitle: string;
  generalInfo: { label: string; value: string }[][];
  itemHeaders: string[];
  itemRows: { [key: string]: string | number }[];
  summary: { label: string; value: string }[];
}

export interface IQueueData {
  queueNumber: number | string;
  name: string;
  gender?: string;
  visitId: string;
  date: string;
  time: string;
}

export interface IPrescriptionData {
  khTitle: string;
  enTitle: string;
  generalInfo: { label: string; value: string }[][];
  itemHeaders: string[];
  itemRows: { [key: string]: string | number }[];
}

export interface IBarcodeData {
    patientName: string;
    ageSex: string;
    barcode: string;
    doctorName: string;
    dateTime: string;
}
