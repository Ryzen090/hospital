import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class PrintQueueService {
    // Default CSS for the queue ticket
    private readonly cssStyle = `
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    @page {
        margin: 0;
    }

    body {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
    }

    .ticket {
        display: flex;
        flex-direction: column;
        width: 405px;
        height: 410px;
        padding: 15px;
        background-color: #f9f9f9;
        text-align: center;
        box-shadow: 0 5px 30px rgba(0, 0, 0, .2);
    }

    .header {
        font-family: 'Battambang', sans-serif;
        margin: 10px 0;
        border-bottom: 1px solid #000;

        .name-gender {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;

            .name,
            .gender {
                font-family: 'Battambang', sans-serif;
                font-size: 18px;
                font-weight: 400;
            }
        }
    }

    .queue-number {
        font-family: sans-serif;
        margin-top: 20px;
        p {
            font-size: 18px;
        }

        span {
            font-size: 100px;
            font-weight: 700;
        }
    }

    hr.dashed {
        border-top: 1px dashed #000;
        margin-top: 30px;
    }

    .visit-info {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        font-family: sans-serif;
        margin-top: 25px;

        .info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            gap: 8px;

            .value,
            .label,
            .date-time{
                &.value {
                    font-size: 30px;
                    font-weight: 400;
                }

                &.label {
                    font-size: 16px;
                    font-weight: 400;
                }

                &.date-time {
                    font-size: 15px;
                    font-weight: 400;
                    color: #202325;
                }
            }
        }

    }

    .qr-code img {
        width: 110px;
    }

  `;

    // Default HTML template for the queue ticket
    private readonly htmlTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          ${this.cssStyle}
        </style>
      </head>
      <body>
        <div class="ticket">
          <div class="header">
            <div class="name-gender">
              <p class="name"><!-- NAME --></p>
              <p class="gender"><!-- GENDER --></p>
            </div>
          </div>
          <div class="queue-number">
            <p>Queue Number</p>
            <span><!-- QUEUE_NUMBER --></span>
          </div>
          <hr class="dashed">
          <div class="visit-info">
            <div class="info">
              <p class="label">Visit ID</p>
              <p class="value"><!-- VISIT_ID --></p>
              <span class="date-time"><!-- TIMESTAMP --></span>
            </div>
            <div class="qr-code">
              <!-- QR_CODE -->
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

    /**
     * Print the queue ticket
     * @param queueData Data for the queue ticket
     */
    printQueueTicket(queueData: IQueueData): void {
        const iframe = document.createElement('iframe');
        iframe.onload = this.setPrint.bind(this);
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.bottom = '0';
        iframe.style.left = '0';
        iframe.style.right = '0';
        iframe.style.visibility = 'hidden';
        iframe.srcdoc = this.getQueueTicketHtml(queueData);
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

    /**
     * Generate the HTML content for the queue ticket
     * @param queueData Data for the queue ticket
     * @returns HTML string for the queue ticket
     */
    private getQueueTicketHtml(queueData: IQueueData): string {
        let html = this.htmlTemplate;

        // Replace placeholders with actual data
        html = html.replace(
            '<!-- QUEUE_NUMBER -->',
            queueData.queueNumber.toString()
        );
        html = html.replace('<!-- VISIT_ID -->', queueData.visitId);
        html = html.replace('<!-- TIMESTAMP -->', queueData.timestamp);
        html = html.replace(
            '<!-- QR_CODE -->',
            `<img src="${queueData.qrCodeUrl}" alt="QR Code" />`
        );
        html = html.replace('<!-- NAME -->', queueData.name);
        html = html.replace('<!-- GENDER -->', queueData.gender);

        return html;
    }
}

// Interface for queue data
export interface IQueueData {
    queueNumber: number;
    name: string;
    gender: string;
    visitId: string;
    timestamp: string;
    qrCodeUrl: string;
}
