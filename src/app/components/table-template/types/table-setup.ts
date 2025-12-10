import { EventEmitter } from "@angular/core";
import { Observable } from "rxjs";
import { Pagination } from "../../../types/class/pagination";
import { TableActionsHandlers } from "./table-action-handler";
import { TableColumn } from "./table-column";
import { TableSetupOptions } from "./table-setup-option";

export class TableSetup {
    response: any;
    defaultPagination: Pagination = new Pagination();
    columns: Array<TableColumn> = [];
    hiddenColumns: Array<string> = [];
    showOrder = true;
    showAction = true;
    pageKey?: string;
    filter?: any;

    // CUSTOMIZE TABLE APPEARANCE
    showShadow: boolean = true;
    showPagination: boolean = true;
    dialogTable: boolean = false;

    exportExcel = false;
    exportCustomExcel = false;
    multi_excel?: boolean = false;
    additional_data?: boolean = false;
    custom_header_excel?: boolean = false;
    excelTitle?: string;
    excelDate?: any;
    fetchExportData?: () => Observable<any> = undefined;

    updateNotifier = new EventEmitter<void>();

    actionHandlers: TableActionsHandlers = {
        show_view_btn_if: () => true,
        show_edit_btn_if: () => false,
        show_delete_btn_if: () => false,
        show_accept_btn_if: () => false,
        show_select_btn_if: () => false,
        show_deselect_btn_if: () => false,
        show_toggle_btn_if: () => false,
        check_toggle_btn_if: () => false,
        show_toggle_add_btn_if: () => false,
        show_toggle_remove_btn_if: () => false,
        show_choose_btn_if: () => false,

        show_menu_edit_if: () => false,
        show_menu_delete_if: () => false,
        show_menu_view_if: () => false,
    };

    private applyConfig(config: Partial<TableSetup>): void {
      Object.assign(this, {
        ...config,
        actionHandlers: {
          ...this.actionHandlers,
          ...config.actionHandlers
        }
      });
    }

    /**
     * @description Use to partially update class properties.
     * @param config - Partial configuration to update.
     */
    update(config?: Partial<TableSetup>): void {
      if (config) this.applyConfig(config);
      this.updateNotifier.emit();
    }

    /**
     * @description Recommended for initial class setup.
     * @param config - Initial configuration.
     * @param options - Optional settings for event emission.
     */
    setup(config: Partial<TableSetup>, options: TableSetupOptions = { emitEvent: true }): void {
      this.applyConfig(config);
      if (options.emitEvent) this.updateNotifier.emit();
    }
  }
