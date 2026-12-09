import { SELECT_BLOCKS } from "./select/_registry";
import { COMBOBOX_BLOCKS } from "./combobox/_registry";
import { DATE_PICKER_BLOCKS } from "./date-picker/_registry";
import { BADGE_BLOCKS } from "./badge/_registry";
import { ACCORDION_BLOCKS } from "./accordion/_registry";
import { ALERT_BLOCKS } from "./alert/_registry";
import { DIALOG_BLOCKS } from "./dialog/_registry";
import { ALERT_DIALOG_BLOCKS } from "./alert-dialog/_registry";
import { AVATAR_BLOCKS } from "./avatar/_registry";
import { BREADCRUMB_BLOCKS } from "./breadcrumb/_registry";
import { BUTTON_BLOCKS } from "./button/_registry";
import { ATTACHMENT_BLOCKS } from "./attachment/_registry";
import { BUBBLE_BLOCKS } from "./bubble/_registry";
import { BUTTON_GROUP_BLOCKS } from "./button-group/_registry";
import { CALENDAR_BLOCKS } from "./calendar/_registry";
import { CARD_BLOCKS } from "./card/_registry";
import { CAROUSEL_BLOCKS } from "./carousel/_registry";
import { CHART_BLOCKS } from "./chart/_registry";
import { CHECKBOX_BLOCKS } from "./checkbox/_registry";
import { COLLAPSIBLE_BLOCKS } from "./collapsible/_registry";
import { COMMAND_BLOCKS } from "./command/_registry";
import { CONTEXT_MENU_BLOCKS } from "./context-menu/_registry";
import { DATA_TABLE_BLOCKS } from "./data-table/_registry";
import { DRAWER_BLOCKS } from "./drawer/_registry";
import { DROPDOWN_MENU_BLOCKS } from "./dropdown-menu/_registry";
import { INPUT_BLOCKS } from "./input/_registry";
import { INPUT_GROUP_BLOCKS } from "./input-group/_registry";
import { NATIVE_SELECT_BLOCKS } from "./native-select/_registry";
import { SPINNER_BLOCKS } from "./spinner/_registry";
import { HOVER_CARD_BLOCKS } from "./hover-card/_registry";
import { EMPTY_BLOCKS } from "./empty/_registry";
import { LABEL_BLOCKS } from "./label/_registry";
import { SEPARATOR_BLOCKS } from "./separator/_registry";
import { TEXTAREA_BLOCKS } from "./textarea/_registry";
import { SWITCH_BLOCKS } from "./switch/_registry";
import { TOOLTIP_BLOCKS } from "./tooltip/_registry";
import { FIELD_BLOCKS } from "./field/_registry";
import { TABS_BLOCKS } from "./tabs/_registry";
import { TOGGLE_BLOCKS } from "./toggle/_registry";
import { TOGGLE_GROUP_BLOCKS } from "./toggle-group/_registry";
import { RADIO_GROUP_BLOCKS } from "./radio-group/_registry";
import { SCROLL_AREA_BLOCKS } from "./scroll-area/_registry";
import { SKELETON_BLOCKS } from "./skeleton/_registry";
import { PROGRESS_BLOCKS } from "./progress/_registry";
import { SLIDER_BLOCKS } from "./slider/_registry";
import { PAGINATION_BLOCKS } from "./pagination/_registry";
import { SHEET_BLOCKS } from "./sheet/_registry";
import { ASPECT_RATIO_BLOCKS } from "./aspect-ratio/_registry";
import { INPUT_OTP_BLOCKS } from "./input-otp/_registry";
import { ITEM_BLOCKS } from "./item/_registry";
import { MARKER_BLOCKS } from "./marker/_registry";
import { MESSAGE_BLOCKS } from "./message/_registry";
import { MESSAGE_SCROLLER_BLOCKS } from "./message-scroller/_registry";
import { TRACE_BLOCKS } from "./trace/_registry";
import { CODE_BLOCK_BLOCKS } from "./code-block/_registry";
import { MENUBAR_BLOCKS } from "./menubar/_registry";
import { NAVIGATION_MENU_BLOCKS } from "./navigation-menu/_registry";
import { TOAST_BLOCKS } from "./toast/_registry";
import { RESIZABLE_BLOCKS } from "./resizable/_registry";
import { SONNER_BLOCKS } from "./sonner/_registry";
import { KBD_BLOCKS } from "./kbd/_registry";
import { STEPPER_BLOCKS } from "./stepper/_registry";
import { TREE_BLOCKS } from "./tree/_registry";
import { POPOVER_BLOCKS } from "./popover/_registry";
import { TYPOGRAPHY_BLOCKS } from "./typography/_registry";
import { SIDEBAR_BLOCKS } from "./sidebar/_registry";
import { QUESTIONNAIRE_BLOCKS } from "./questionnaire/_registry";

// One list per component family, in catalog order — a new family is one import here.
export const BLOCKS = [
  ...SELECT_BLOCKS,
  ...COMBOBOX_BLOCKS,
  ...DATE_PICKER_BLOCKS,
  ...BADGE_BLOCKS,
  ...ACCORDION_BLOCKS,
  ...ALERT_BLOCKS,
  ...DIALOG_BLOCKS,
  ...ALERT_DIALOG_BLOCKS,
  ...AVATAR_BLOCKS,
  ...BREADCRUMB_BLOCKS,
  ...BUTTON_BLOCKS,
  ...ATTACHMENT_BLOCKS,
  ...BUBBLE_BLOCKS,
  ...BUTTON_GROUP_BLOCKS,
  ...CALENDAR_BLOCKS,
  ...CARD_BLOCKS,
  ...CAROUSEL_BLOCKS,
  ...CHART_BLOCKS,
  ...CHECKBOX_BLOCKS,
  ...COLLAPSIBLE_BLOCKS,
  ...COMMAND_BLOCKS,
  ...CONTEXT_MENU_BLOCKS,
  ...DATA_TABLE_BLOCKS,
  ...DRAWER_BLOCKS,
  ...DROPDOWN_MENU_BLOCKS,
  ...INPUT_BLOCKS,
  ...INPUT_GROUP_BLOCKS,
  ...NATIVE_SELECT_BLOCKS,
  ...SPINNER_BLOCKS,
  ...HOVER_CARD_BLOCKS,
  ...EMPTY_BLOCKS,
  ...LABEL_BLOCKS,
  ...SEPARATOR_BLOCKS,
  ...TEXTAREA_BLOCKS,
  ...SWITCH_BLOCKS,
  ...TOOLTIP_BLOCKS,
  ...FIELD_BLOCKS,
  ...TABS_BLOCKS,
  ...TOGGLE_BLOCKS,
  ...TOGGLE_GROUP_BLOCKS,
  ...RADIO_GROUP_BLOCKS,
  ...SCROLL_AREA_BLOCKS,
  ...SKELETON_BLOCKS,
  ...PROGRESS_BLOCKS,
  ...SLIDER_BLOCKS,
  ...PAGINATION_BLOCKS,
  ...SHEET_BLOCKS,
  ...ASPECT_RATIO_BLOCKS,
  ...INPUT_OTP_BLOCKS,
  ...ITEM_BLOCKS,
  ...MARKER_BLOCKS,
  ...MESSAGE_BLOCKS,
  ...MESSAGE_SCROLLER_BLOCKS,
  ...TRACE_BLOCKS,
  ...CODE_BLOCK_BLOCKS,
  ...MENUBAR_BLOCKS,
  ...NAVIGATION_MENU_BLOCKS,
  ...TOAST_BLOCKS,
  ...RESIZABLE_BLOCKS,
  ...SONNER_BLOCKS,
  ...KBD_BLOCKS,
  ...POPOVER_BLOCKS,
  ...TYPOGRAPHY_BLOCKS,
  ...SIDEBAR_BLOCKS,
  ...QUESTIONNAIRE_BLOCKS,
  ...STEPPER_BLOCKS,
  ...TREE_BLOCKS,
];
