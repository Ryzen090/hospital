export interface TableActionsHandlers {
    show_view_btn_if?: (element: any) => boolean;
    show_edit_btn_if?: (element: any) => boolean;
    show_delete_btn_if?: (element: any) => boolean;
    show_accept_btn_if?: (element: any) => boolean;
    show_select_btn_if?: (element: any) => boolean;
    show_deselect_btn_if?: (element: any) => boolean;
    show_toggle_btn_if?: (element: any) => boolean;
    check_toggle_btn_if?: (element: any) => boolean;
    show_toggle_add_btn_if?: (element: any) => boolean;
    show_toggle_remove_btn_if?: (element: any) => boolean;
    show_choose_btn_if?: (element: any) => boolean;
    show_print_btn_if?: (element: any) => boolean;
    show_more_btn_if?: (element: any) => boolean;

    show_menu_edit_if?: (element: any) => boolean;
    show_menu_delete_if?: (element: any) => boolean;
    show_menu_view_if?: (element: any) => boolean;
  }
