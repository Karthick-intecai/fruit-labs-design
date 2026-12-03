/* Public prop types of every component. */
import * as React from "react";

export interface SidebarItem { label: React.ReactNode; href?: string; icon?: string; color?: string; count?: number; active?: boolean; onClick?: () => void }
export interface SelectOption { value: string; label: React.ReactNode; description?: React.ReactNode; group?: string; icon?: string; avatar?: React.ReactNode; meta?: React.ReactNode; disabled?: boolean }
export interface TreeNode { id: string; label: React.ReactNode; icon?: string; meta?: React.ReactNode; children?: TreeNode[] }
export interface FieldRule { required?: boolean | string; minLength?: number; minLengthMessage?: string; pattern?: RegExp; patternMessage?: string; validate?: (value: any, values: Record<string, any>) => string | null | undefined }
export interface UseFormOptions<T extends Record<string, any>> { initialValues?: T; rules?: Partial<Record<keyof T, FieldRule>>; validate?: (values: T) => Partial<Record<keyof T | "_form", string>>; onSubmit?: (values: T) => void | Promise<void> }
export interface FieldBinding { name: string; value?: any; checked?: boolean; error?: string; required: boolean; onChange: (eOrValue: any) => void; onBlur?: () => void }
export interface UseFormResult<T> { values: T; errors: Partial<Record<keyof T | "_form", string>>; touched: Partial<Record<keyof T, boolean>>; submitting: boolean; submitted: boolean; setValue: (name: keyof T, value: any) => void; field: (name: keyof T, kind?: "event" | "value" | "checked") => FieldBinding; handleSubmit: (e?: React.FormEvent) => void; reset: () => void }

/** Stroke icon set, 24px grid, 2px stroke, round caps; inherits currentColor. */
export interface IconProps {
  name: 'chevronRight'|'chevronLeft'|'chevronDown'|'chevronUp'|'updown'|'plus'|'minus'|'check'|'xmark'|'search'|'heart'|'share'|'upload'|'bell'|'home'|'compass'|'person'|'ellipsis'|'trash'|'moon'|'sun'|'grid'|'copy'|'star'|'sidebar'|'photo'|'pencil'|'info'|'warning'|'lock'|'calendar'|'chart'|'settings'|'filter'|'download'|'link'|'mail'|'play'|'music'|'file'|'logout'|'menu' | string;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Sets `data-theme` on <html> (light, dark or system) and wraps the app in the .fd-root base. */
export interface ThemeProviderProps {
  theme?: 'light' | 'dark' | 'system';
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Translucent material: fill + 22px backdrop blur + 180% saturation + a bright top edge. */
export interface GlassPanelProps {
  strong?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Capsule button in five styles and three sizes, with optional icons and a loading state. */
export interface ButtonProps {
  variant?: 'filled' | 'tinted' | 'gray' | 'plain' | 'destructive' | 'danger' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  icon?: string | React.ReactNode;
  iconRight?: string | React.ReactNode;
  loading?: boolean;
  block?: boolean;
  href?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  children?: React.ReactNode;
}

/** Round icon-only button, 44px by default (32 / 56 for sm / lg). */
export interface IconButtonProps {
  style?: React.CSSProperties;
  icon: string | React.ReactNode;
  label: string;
  variant?: 'gray' | 'filled' | 'tinted' | 'plain' | 'destructive' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

/** Icon button that copies text to the clipboard and confirms with a check. */
export interface CopyButtonProps {
  text: string;
  label?: string;
  variant?: 'plain' | 'gray' | 'tinted';
  className?: string;
}

/** On/off switch for settings that apply immediately; supports required, hint and error. */
export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  onBlur?: () => void;
  label?: string;
  showLabel?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  name?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

/** Checkbox with checked, unchecked and indeterminate states, plus required, hint and visible error. */
export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  onBlur?: () => void;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Single choice from a short list, as a fieldset of radios; supports required, hint and error. */
export interface RadioGroupProps {
  options: Array<string | { value: string; label: React.ReactNode; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  name?: string;
  inline?: boolean;
  className?: string;
}

/** Single radio input. Prefer RadioGroup. */
export interface RadioProps {
  invalid?: boolean;
  name?: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  children?: React.ReactNode;
}

/** Pill-shaped switcher between 2–5 views or modes. */
export interface SegmentedControlProps {
  options: Array<string | { value: string; label: React.ReactNode; icon?: string }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Filter chip: toggles a filter on or off, or shows a removable applied filter. */
export interface ChipProps {
  selected?: boolean;
  icon?: string;
  variant?: 'default' | 'dashed';
  onRemove?: () => void;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
}

/** Minus/plus control for small integer adjustments. */
export interface StepperProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  label?: string;
  className?: string;
}

/** Linear progress, determinate or indeterminate (omit `value`). */
export interface ProgressProps {
  ariaLabel?: string;
  value?: number | null;
  label?: string;
  showValue?: boolean;
  className?: string;
}

/** Circular progress for compact spaces. */
export interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

/** Indeterminate loading spinner. */
export interface SpinnerProps {
  size?: number;
  label?: string;
  color?: string;
  className?: string;
}

/** Date or date-range field that opens a calendar popover. */
export interface DatePickerProps {
  style?: React.CSSProperties;
  mode?: 'single' | 'range';
  value?: Date | { start: Date; end: Date | null } | null;
  defaultValue?: Date | { start: Date; end: Date | null } | null;
  onChange?: (value: any) => void;
  label?: string;
  placeholder?: string;
  min?: Date;
  max?: Date;
  className?: string;
}

/** Inline month calendar (single or range). */
export interface CalendarProps {
  mode?: 'single' | 'range';
  value?: any;
  defaultValue?: any;
  onChange?: (value: any) => void;
  min?: Date;
  max?: Date;
  className?: string;
}

/** One uploaded or uploading file with type tag, progress or size, and remove. */
export interface FileItemProps {
  name: string;
  size?: string;
  progress?: number;
  onRemove?: () => void;
  className?: string;
}

/** Small status label; tone pairs color with a word. */
export interface BadgeProps {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  dot?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Red numeric badge for unread counts. */
export interface CountBadgeProps {
  count: number;
  max?: number;
  label?: string;
  className?: string;
}

/** Round avatar: image or initials on a fruit color derived from the name. */
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: number;
  color?: string;
  className?: string;
}

/** Overlapping avatars with a +N overflow. */
export interface AvatarGroupProps {
  people: Array<string | { name: string; src?: string }>;
  max?: number;
  size?: number;
  className?: string;
}

/** Keycap for keyboard shortcuts. */
export interface KbdProps {
  className?: string;
  children?: React.ReactNode;
}

/** 1px hairline separator. */
export interface DividerProps {
  className?: string;
  style?: React.CSSProperties;
}

/** Content container on surface with optional title, subtitle and header actions. */
export interface CardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: 'default' | 'flat' | 'inset';
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Inset grouped list with optional header and footer; holds ListRow items. */
export interface ListProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** One list row: icon tile, title, subtitle, value, trailing control, chevron. */
export interface ListRowProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: string | React.ReactNode;
  iconColor?: string;
  value?: React.ReactNode;
  trailing?: React.ReactNode;
  chevron?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** KPI tile: label, big tabular value, delta badge with arrow, footnote. */
export interface StatTileProps {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: string;
  trend?: 'up' | 'down';
  good?: boolean;
  footnote?: React.ReactNode;
  className?: string;
}

/** Expandable sections for FAQs and grouped settings. */
export interface AccordionProps {
  items: Array<{ value?: string; title: React.ReactNode; content: React.ReactNode }>;
  value?: string[];
  defaultValue?: string[];
  onChange?: (open: string[]) => void;
  multiple?: boolean;
  className?: string;
}

/** Data table: toolbar slot, sortable columns, row selection, custom cells, empty state, footer. */
export interface TableProps {
  columns: Array<{ key: string; header: React.ReactNode; render?: (row: any) => React.ReactNode; sortable?: boolean; sortValue?: (row: any) => any; width?: number | string; align?: 'left' | 'right' | 'center' }>;
  rows: any[];
  rowKey?: string;
  selectable?: boolean;
  selected?: any[];
  onSelectionChange?: (ids: any[]) => void;
  onRowClick?: (row: any) => void;
  defaultSort?: { key: string; dir: 'asc' | 'desc' } | null;
  density?: 'default' | 'compact';
  toolbar?: React.ReactNode;
  footer?: React.ReactNode;
  empty?: React.ReactNode;
  caption?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Inline tinted message in the page flow: info, success, warning, danger. */
export interface CalloutProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: React.ReactNode;
  icon?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Page-level persistent message across the top of a page or section. */
export interface BannerProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  icon?: string;
  action?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
  children?: React.ReactNode;
}

/** Transient confirmation with optional action (Undo) and dismiss. Use via Toaster + toast(). */
export interface ToastProps {
  id?: number;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'success' | 'danger' | 'warning' | 'neutral' | 'info';
  icon?: string;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
  className?: string;
}

/** Toast region (bottom-right). Pair with the `toast()` function. */
export interface ToasterProps {
  max?: number;
  static?: boolean;
  items?: ToastProps[];
  className?: string;
}

/** Shimmering placeholder that matches the layout it replaces. */
export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  radius?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

/** What's missing and one action to fix it. */
export interface EmptyStateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: string;
  action?: React.ReactNode;
  className?: string;
}

/** Dialog for focused tasks: header, scrollable body, footer. Traps focus; Esc and scrim close it. */
export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  dismissible?: boolean;
  contained?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Alert dialog that confirms an action; `tone="danger"` for destructive ones. */
export interface ConfirmDialogProps {
  open: boolean;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'default' | 'danger';
  icon?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  contained?: boolean;
  className?: string;
}

/** Side sheet for details and edits without leaving the page; bottom sheet on phones. */
export interface DrawerProps {
  open: boolean;
  onClose?: () => void;
  title: React.ReactNode;
  footer?: React.ReactNode;
  width?: number | string;
  contained?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Short inverted text hint on hover/focus. Never interactive. */
export interface TooltipProps {
  content: React.ReactNode;
  shortcut?: string;
  placement?: 'top' | 'bottom';
  open?: boolean;
  children: React.ReactNode;
}

/** Floating panel anchored to a trigger for rich, interactive content. */
export interface PopoverProps {
  trigger: React.ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: 'start' | 'end';
  width?: number;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Dropdown or context menu on strong glass; keyboard navigable. */
export interface MenuProps {
  items: Array<'-' | { separator: true } | { section: string } | { label: React.ReactNode; icon?: string; shortcut?: string; danger?: boolean; disabled?: boolean; onSelect?: () => void }>;
  trigger?: React.ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: 'start' | 'end';
  label?: string;
  className?: string;
}

/** ⌘K command menu: search, grouped results, keyboard first. */
export interface CommandPaletteProps {
  open: boolean;
  onClose?: () => void;
  groups: Array<{ label: string; items: Array<{ label: string; icon?: string; shortcut?: string; onSelect?: () => void }> }>;
  placeholder?: string;
  label?: string;
  contained?: boolean;
}

/** Underline or pill tabs with keyboard arrows; optional panels via `content`. */
export interface TabsProps {
  tabs: Array<string | { value: string; label: React.ReactNode; icon?: string; count?: number; content?: React.ReactNode }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'pill';
  className?: string;
  style?: React.CSSProperties;
}

/** Path to the current page; last item is the current page. */
export interface BreadcrumbsProps {
  items: Array<{ label: React.ReactNode; href?: string; onClick?: () => void }>;
  className?: string;
}

/** Progress through a multi-step flow (done, current, upcoming). */
export interface StepsProps {
  steps: React.ReactNode[];
  current?: number;
  className?: string;
}

/** Page buttons with prev/next and ellipses. */
export interface PaginationProps {
  label?: string;
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  className?: string;
}

/** Glass top bar: brand, primary nav, then any right-side children (search, bell, account). */
export interface AppHeaderProps {
  brand?: React.ReactNode;
  logo?: React.ReactNode;
  brandHref?: string;
  links?: Array<{ label: React.ReactNode; href?: string; active?: boolean; onClick?: () => void }>;
  flat?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** App navigation column with sections, counts and colored team dots. */
export interface SidebarProps {
  header?: React.ReactNode;
  items?: SidebarItem[];
  sections?: Array<{ title?: string; items: SidebarItem[] }>;
  glass?: boolean;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Floating glass tab bar for phone layouts. */
export interface TabBarProps {
  items: Array<{ value: string; label: string; icon: string }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  className?: string;
}

/** Monospace code panel with title and copy button. */
export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

/** Vertical list of events or steps with status dots. */
export interface TimelineProps {
  items: Array<{ title: React.ReactNode; description?: React.ReactNode; time?: string; status?: 'done' | 'running' | 'pending' | 'error' }>;
  className?: string;
}

/** One chat turn: user bubble on the right, assistant text on the left with avatar, attachments and actions. */
export interface ChatMessageProps {
  role?: 'user' | 'assistant' | 'system';
  name?: string;
  avatar?: React.ReactNode;
  streaming?: boolean;
  attachments?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/** Auto-growing composer: Enter sends, Shift+Enter new line, attach, tools, model slot, send/stop. */
export interface PromptInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  onStop?: () => void;
  onAttach?: () => void;
  busy?: boolean;
  placeholder?: string;
  attachments?: React.ReactNode;
  tools?: React.ReactNode;
  model?: React.ReactNode;
  maxHeight?: number;
  label?: string;
  className?: string;
}

/** Starter prompts shown before the first message. */
export interface SuggestionChipsProps {
  items: Array<string | { label: string; icon?: string }>;
  onSelect?: (label: string) => void;
  className?: string;
}

/** Three pulsing dots while the assistant prepares a reply. */
export interface TypingIndicatorProps {
  label?: string;
  className?: string;
}

/** Copy, thumbs up/down and regenerate under an assistant reply. */
export interface MessageActionsProps {
  text?: string;
  onFeedback?: (v: 'up' | 'down') => void;
  onRetry?: () => void;
}

/** Collapsible card for one tool/function call: name, summary, status, duration, input and output. */
export interface ToolCallProps {
  name: string;
  summary?: React.ReactNode;
  status?: 'running' | 'done' | 'error' | 'pending' | 'cancelled';
  icon?: string;
  duration?: string;
  input?: any;
  output?: any;
  defaultOpen?: boolean;
  className?: string;
}

/** Collapsible “Thinking…” / “Thought for 8s” disclosure for model reasoning. */
export interface ReasoningProps {
  thinking?: boolean;
  duration?: string;
  label?: string;
  defaultOpen?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Task plan with progress bar and step timeline that updates as the agent works. */
export interface AgentPlanProps {
  title?: React.ReactNode;
  steps: Array<{ title: React.ReactNode; description?: React.ReactNode; time?: string; status?: 'done' | 'running' | 'pending' | 'error' }>;
  className?: string;
}

/** Human-in-the-loop request: what the agent wants to do, risk level, details, Deny / Always allow / Allow once. */
export interface ApprovalCardProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  detail?: string;
  risk?: 'low' | 'medium' | 'high';
  approveLabel?: string;
  denyLabel?: string;
  onApprove?: () => void;
  onDeny?: () => void;
  onAlwaysAllow?: () => void;
  className?: string;
}

/** Numbered source pills for grounded answers; pair with inline Citation markers. */
export interface SourceListProps {
  sources: Array<{ title: string; href?: string; domain?: string }>;
  className?: string;
}

/** Inline numbered citation marker linking to a source. */
export interface CitationProps {
  n: number;
  href?: string;
}

/** File attached to a prompt or message, with type tag, name, size and remove. */
export interface AttachmentChipProps {
  name: string;
  size?: string;
  onRemove?: () => void;
  className?: string;
}

/** Status dot + word for an agent or run: idle, thinking, running, waiting, done, error. */
export interface AgentStatusProps {
  status?: 'idle' | 'thinking' | 'running' | 'waiting' | 'done' | 'error';
  label?: string;
  className?: string;
}

/** Compact select for choosing a model or agent. */
export interface ModelPickerProps {
  label?: string;
  options: Array<string | { value: string; label: React.ReactNode }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  width?: number;
  className?: string;
}

/** Context/usage meter that turns orange above 70% and red above 90%. */
export interface TokenMeterProps {
  used: number;
  limit: number;
  label?: string;
  className?: string;
}

/** Unified diff of a proposed code change with +/− counts. */
export interface DiffViewProps {
  lines: string[]; // each starts with '+', '-' or ' '
  filename?: string;
  className?: string;
}

/** Sidebar list of chats or agent runs, grouped by date, with live status. */
export interface ConversationListProps {
  groups: Array<{ label: string; items: Array<{ title: string; href?: string; active?: boolean; status?: string; onClick?: () => void }> }>;
  label?: string;
  className?: string;
}

/** Side panel for an agent's output (document, code, preview) with tabs and actions. */
export interface ArtifactPanelProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: string;
  tabs?: string[];
  tab?: string;
  onTabChange?: (v: string) => void;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/** Label + control + hint/error wrapper; adds a required asterisk or an (optional) marker. */
export interface FieldProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode | ((id: string) => React.ReactNode);
}

/** Labelled input with prefix/suffix, attached add-ons, password reveal, strength meter, clear button, sizes and validation states. */
export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  icon?: string;
  prefix?: string | React.ReactNode; // inline text/icon name/node before the value, e.g. '$' or 'https://'
  suffix?: string | React.ReactNode; // inline after the value, e.g. 'kg' or '.com'
  prefixAddon?: React.ReactNode; // attached box on the left, e.g. 'https://'
  suffixAddon?: React.ReactNode; // attached box on the right, e.g. 'USD'
  trailing?: React.ReactNode;
  clearable?: boolean;
  revealable?: boolean;
  showStrength?: boolean;
  onValueChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
}

/** TextField preset for passwords: lock icon, show/hide toggle, optional strength meter. */
export interface PasswordFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string;
  showStrength?: boolean;
  revealable?: boolean;
  error?: React.ReactNode;
  hint?: React.ReactNode;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/** Pill search input that can hold search tags (tokens); Enter turns the text into a tag, Backspace removes the last one. */
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  tags?: Array<string | { label: string }>;
  onTagsChange?: (tags: any[]) => void;
  onSearch?: (query: string, tags: any[]) => void;
  onClear?: () => void;
  tagOnEnter?: boolean;
  size?: 'sm' | 'md';
}

/** Multi-line input with sizes, required/optional, error and character count. */
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  maxLength?: number;
  showCount?: boolean;
  rows?: number;
  size?: 'sm' | 'md';
}

/** Design dropdown (no native select): single or multiple, optional search box, groups, icons, descriptions, clearable, keyboard support. */
export interface SelectProps {
  defaultQuery?: string;
  optional?: boolean;
  options: Array<string | SelectOption>;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: any) => void;
  multiple?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  onSearch?: (q: string) => void;
  loading?: boolean;
  clearable?: boolean;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  icon?: string;
  size?: 'sm' | 'md';
  width?: number | string;
  menuWidth?: number;
  maxHeight?: number;
  maxChips?: number;
  emptyText?: string;
  defaultOpen?: boolean;
  disabled?: boolean;
  ariaLabel?: string; // name when there is no visible label
  className?: string;
  style?: React.CSSProperties;
}

/** Select preset with multiple=true, search and clear: chips in the trigger, checkboxes in the list. */
export interface MultiSelectProps {
  options: Array<string | SelectOption>;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  label?: string;
  placeholder?: string;
  maxChips?: number;
  required?: boolean;
  defaultOpen?: boolean;
}

/** Combobox: type to filter suggestions (or fetch them with onSearch + loading), match highlighted, keyboard navigation, free text allowed. */
export interface AutocompleteProps {
  options?: Array<string | SelectOption>;
  value?: string;
  defaultValue?: string;
  onChange?: (text: string) => void;
  onSelect?: (option: SelectOption) => void;
  onSearch?: (q: string) => void;
  onSubmit?: (text: string) => void;
  loading?: boolean;
  filter?: boolean;
  limit?: number;
  allowFreeText?: boolean;
  openOnFocus?: boolean;
  clearable?: boolean;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  icon?: string | null;
  prefix?: string | React.ReactNode; // inline text/icon name/node before the value, e.g. '$' or 'https://'
  suffix?: string | React.ReactNode; // inline after the value, e.g. 'kg' or '.com'
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
  emptyText?: string;
  footer?: React.ReactNode;
  defaultOpen?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Multi-value input: type and press Enter or comma to add tags, Backspace to remove; optional suggestions, max and allowCustom. */
export interface TagInputProps {
  defaultQuery?: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  suggestions?: Array<string | SelectOption>;
  allowCustom?: boolean;
  max?: number;
  limit?: number;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  icon?: string;
  size?: 'sm' | 'md';
  defaultOpen?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Numeric field with design +/− buttons, arrow-key stepping, min/max clamp, prefix/suffix. */
export interface NumberInputProps {
  value?: number | string;
  defaultValue?: number | string;
  onChange?: (value: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  placeholder?: string;
  prefix?: string | React.ReactNode; // inline text/icon name/node before the value, e.g. '$' or 'https://'
  suffix?: string | React.ReactNode; // inline after the value, e.g. 'kg' or '.com'
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** One-time code: N boxes, auto-advance, paste fills all, onComplete when full. */
export interface InputOTPProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  alphanumeric?: boolean;
  separatorAt?: number;
  error?: boolean;
  disabled?: boolean;
  label?: string;
  className?: string;
}

/** Time slot dropdown built on Select (searchable), 12h or 24h, configurable step and hours. */
export interface TimePickerProps {
  value?: string; // 'HH:mm'
  defaultValue?: string;
  onChange?: (value: string) => void;
  step?: number; // minutes
  startHour?: number;
  endHour?: number;
  use24h?: boolean;
  searchable?: boolean;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  placeholder?: string;
  width?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

/** Swatch grid plus hex field. */
export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  swatches?: string[];
  label?: string;
  hint?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/** Custom slider (no native range): pointer drag, keyboard (arrows, Page, Home/End), single value or range, value tooltip. */
export interface SliderProps {
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: any) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  format?: (v: number) => string;
  iconStart?: string;
  iconEnd?: string;
  disabled?: boolean;
  className?: string;
}

/** Click-or-drop zone with a visible label, custom title, hint, sizes and error; pair with FileItem rows. */
export interface FileUploadProps {
  onFiles?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  label?: React.ReactNode;
  title?: React.ReactNode;
  hint?: string;
  error?: React.ReactNode;
  required?: boolean;
  size?: 'sm' | 'md';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Form recipe: grid layout, sections, required fields, inline validation on blur, error summary, submit with loading. Includes useForm(), FormRow and FormSection. */
export interface FormProps {
  columns?: number;
  gap?: number;
  title?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  actions?: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
  children?: React.ReactNode;
}

/** Flex stack with token gaps (gap={4} = 16px). */
export interface StackProps {
  direction?: 'column' | 'row';
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 14 | 16 | string;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  wrap?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** CSS grid with N equal columns or auto-fill by `min` width. */
export interface GridProps {
  columns?: number;
  min?: number;
  gap?: number | string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Centered page container with max width and responsive side padding. */
export interface ContainerProps {
  width?: number | string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Semantic heading (h1–h6) mapped to the type ramp. */
export interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 'large-title' | 'title-1' | 'title-2' | 'title-3' | 'headline';
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Paragraph/inline text with type-ramp size and tone (secondary, accent, danger, success). */
export interface TextProps {
  size?: 'body' | 'callout' | 'subhead' | 'footnote' | 'caption-1' | 'caption-2' | 'headline';
  tone?: 'default' | 'secondary' | 'accent' | 'danger' | 'success';
  weight?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Keeps media at a fixed ratio (16:9 default). */
export interface AspectRatioProps {
  ratio?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Scrollable region with thin themed scrollbar, keyboard focusable. */
export interface ScrollAreaProps {
  maxHeight?: number | string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Single show/hide section. */
export interface CollapsibleProps {
  title: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children?: React.ReactNode;
}

/** Two-state button (bold, mute, pin). */
export interface ToggleProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  icon?: string;
  label?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Row of toggles; single or multiple selection (text alignment, view mode, formatting). */
export interface ToggleGroupProps {
  items: Array<{ value: string; icon?: string; text?: React.ReactNode; label?: string; disabled?: boolean }>;
  type?: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: any) => void;
  allowEmpty?: boolean;
  label?: string;
  className?: string;
}

/** Groups related buttons; `attached` joins them into one capsule. */
export interface ButtonGroupProps {
  attached?: boolean;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Right-click menu on any area; same items API as Menu. */
export interface ContextMenuProps {
  items: MenuProps['items'];
  label?: string;
  defaultOpen?: boolean;
  defaultPosition?: { x: number; y: number };
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Preview card on hover/focus of a link or avatar. */
export interface HoverCardProps {
  trigger: React.ReactNode;
  defaultOpen?: boolean;
  openDelay?: number;
  width?: number;
  label?: string;
  children?: React.ReactNode;
}

/** Desktop-app style menu bar (File, Edit, View) with dropdown menus. */
export interface MenubarProps {
  menus: Array<{ label: string; items: MenuProps['items'] }>;
  label?: string;
  className?: string;
}

/** Slides with prev/next glass buttons and dots; keyboard and screen-reader labelled. */
export interface CarouselProps {
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (i: number) => void;
  loop?: boolean;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Star rating input or read-only display. */
export interface RatingProps {
  value?: number;
  defaultValue?: number;
  onChange?: (v: number) => void;
  max?: number;
  readOnly?: boolean;
  clearable?: boolean;
  showValue?: boolean;
  size?: number;
  label?: string;
  className?: string;
}

/** Hierarchical list (files, folders, categories) with expand/collapse and selection; arrow keys open and close. */
export interface TreeViewProps {
  items: TreeNode[];
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  selected?: string;
  defaultSelected?: string;
  onSelect?: (id: string) => void;
  label?: string;
  className?: string;
}

/** Grouped or stacked bars on one axis with hover tooltip, legend (2+ series) and a table view. */
export interface BarChartProps {
  width?: number;
  labels: string[];
  series: Array<{ name: string; data: number[]; color?: string }>;
  stacked?: boolean;
  height?: number;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  format?: (v: number) => string;
  xLabel?: string;
  allowTable?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Trend over time: 2px lines, crosshair + tooltip on hover, optional area for one series, table view. */
export interface LineChartProps {
  width?: number;
  labels: string[];
  series: Array<{ name: string; data: number[]; color?: string }>;
  area?: boolean;
  height?: number;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  format?: (v: number) => string;
  allowTable?: boolean;
  className?: string;
}

/** Part-to-whole for ≤5 slices with center total, hover detail and % legend. */
export interface DonutChartProps {
  valueLabel?: React.ReactNode;
  data: Array<{ label: string; value: number; color?: string }>;
  size?: number;
  thickness?: number;
  centerValue?: React.ReactNode;
  centerLabel?: string;
  title?: React.ReactNode;
  format?: (v: number) => string;
  allowTable?: boolean;
  className?: string;
}

/** Tiny inline trend line for tables and stat tiles. */
export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  label?: string;
  className?: string;
}

/** Inline text link in accent ink; `external` opens a new tab with an icon. */
export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  external?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Phone number with a searchable country-code dropdown (search by country or +code) and a tel input. */
export interface PhoneInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (number: string) => void;
  country?: string;
  defaultCountry?: string;
  onCountryChange?: (iso: string) => void;
  countries?: Array<[string, string, string]>;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  size?: 'sm' | 'md';
  className?: string;
  style?: React.CSSProperties;
}

/** Money amount with the currency symbol, locale grouping (12,00,000 in en-IN), and an attached currency code. */
export interface CurrencyInputProps {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | string | null) => void;
  currency?: string;
  locale?: string;
  decimals?: number;
  showCode?: boolean;
  label?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
}

export interface FormRowProps { span?: number | 'full'; children?: React.ReactNode }
export interface FormSectionProps { title: React.ReactNode; description?: React.ReactNode; columns?: number; children?: React.ReactNode }


/** Translations, date and number language, and text direction for everything inside. */
export interface LocaleProviderProps {
  locale?: string; // BCP 47 tag such as 'ar' or 'hi-IN'
  dir?: 'ltr' | 'rtl';
  messages?: Record<string, string>; // keys are the English strings
  className?: string;
  children?: React.ReactNode;
}
