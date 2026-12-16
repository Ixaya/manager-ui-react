import registry from '../../src/registry.json';

export interface PageMeta {
  id: string;
  title: string;
  lead: string;
  nav: string;
}

export const PAGES: PageMeta[] = [
  {
    id: 'manager',
    title: 'Manager',
    nav: 'Manager',
    lead: 'The components that exist because Ixaya Manager exists: the modules registry, the permission gate, the REST error envelope, the list shape and the login.',
  },
  {
    id: 'foundations',
    title: 'Foundations',
    nav: 'Foundations',
    lead: 'The tokens every component is built from: colour roles, type, space, motion. Light and dark come from the same file as the Vue package.',
  },
  {
    id: 'forms',
    title: 'Substrate · forms',
    nav: 'Forms',
    lead: 'The atoms of a form, each carrying its own label, hint and error, so a screen cannot forget the wiring.',
  },
  {
    id: 'structure',
    title: 'Substrate · structure',
    nav: 'Structure',
    lead: 'The furniture of an admin screen: tables that sort and page, dialogs that keep focus, and the trail that says where you are.',
  },
  {
    id: 'feedback',
    title: 'Feedback',
    nav: 'Feedback',
    lead: 'A ring that says work is happening, a status that survives greyscale, and the four states a screen can be in.',
  },
  {
    id: 'compare',
    title: 'React and Vue, side by side',
    nav: 'Compare',
    lead: 'The same form, rendered by both implementations: the live React one here, the Vue one in its own gallery, and the two captures at 1440 px.',
  },
  {
    id: 'docs',
    title: 'Docs',
    nav: 'Docs',
    lead: 'How to install it, wire the permissions, build a list screen, and what the build refuses to ship.',
  },
];

/** Which page each registry component is documented on. Guards run against this. */
export const SECTION_PAGE: Record<string, string> = {
  MgrModuleSlot: 'manager',
  MgrPermissionGate: 'manager',
  MgrState: 'manager',
  MgrDataTable: 'manager',
  MgrModuleCard: 'manager',
  MgrSessionList: 'manager',
  MgrLoginForm: 'manager',
  MgrButton: 'forms',
  MgrFormField: 'forms',
  MgrInput: 'forms',
  MgrTextarea: 'forms',
  MgrSelect: 'forms',
  MgrCombobox: 'forms',
  MgrCheckbox: 'forms',
  MgrRadioGroup: 'forms',
  MgrRadio: 'forms',
  MgrUpload: 'forms',
  MgrTable: 'structure',
  MgrCard: 'structure',
  MgrTabs: 'structure',
  MgrPagination: 'structure',
  MgrMenu: 'structure',
  MgrBreadcrumbs: 'structure',
  MgrModal: 'structure',
  MgrDrawer: 'structure',
  MgrSpinner: 'feedback',
  MgrBadge: 'feedback',
};

export const COMPONENTS = registry.components.map((entry) => entry.name);

/** Only for the guard: a page that claims a component must be one of the pages. */
export const PAGE_IDS = PAGES.map((page) => page.id);
