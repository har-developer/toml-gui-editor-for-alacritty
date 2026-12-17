export type CursorShape = 'Block' | 'Underline' | 'Beam';
export type CursorBlinking = 'Never' | 'Off' | 'On' | 'Always';

export interface CursorStyle {
  shape?: CursorShape;
  blinking?: CursorBlinking;
}

export interface AnsiColors {
  black?: string;
  red?: string;
  green?: string;
  yellow?: string;
  blue?: string;
  magenta?: string;
  cyan?: string;
  white?: string;
}

export interface ColorPair {
  foreground?: string;
  background?: string;
}

export interface IndexedColor {
  index: number;
  color: string;
}

export interface FontStyleSpec {
  family?: string;
  style?: string;
}

export interface OffsetSpec {
  x?: number;
  y?: number;
}

export interface ProgramArgs {
  program: string;
  args?: string[];
}

export interface KeyBinding {
  key: string;
  mods?: string;
  mode?: string;
  action?: string;
  chars?: string;
}

export interface MouseBinding {
  mouse: string;
  mods?: string;
  mode?: string;
  action?: string;
  chars?: string;
}

export interface HintRule {
  regex?: string;
  hyperlinks?: boolean;
  command?: string | ProgramArgs;
  post_processing?: boolean;
  persist?: boolean;
  mouse?: {
    enabled?: boolean;
    mods?: string;
  };
  binding?: {
    key?: string;
    mods?: string;
    mode?: string;
  };
}

export interface AlacrittyConfig {
  general?: {
    import?: string[];
    working_directory?: string;
    live_config_reload?: boolean;
    ipc_socket?: boolean;
  };
  env?: Record<string, string>;
  window?: {
    dimensions?: {
      columns?: number;
      lines?: number;
    };
    position?: {
      x?: number;
      y?: number;
    };
    padding?: {
      x?: number;
      y?: number;
    };
    dynamic_padding?: boolean;
    decorations?: 'Full' | 'None' | 'Transparent' | 'Buttonless';
    opacity?: number;
    blur?: boolean;
    startup_mode?: 'Windowed' | 'Maximized' | 'Fullscreen' | 'SimpleFullscreen';
    title?: string;
    dynamic_title?: boolean;
    class?: {
      instance?: string;
      general?: string;
    };
    decorations_theme_variant?: 'Dark' | 'Light' | 'None';
    resize_increments?: boolean;
    option_as_alt?: 'OnlyLeft' | 'OnlyRight' | 'Both' | 'None';
  };
  scrolling?: {
    history?: number;
    multiplier?: number;
  };
  font?: {
    normal?: FontStyleSpec;
    bold?: FontStyleSpec;
    italic?: FontStyleSpec;
    bold_italic?: FontStyleSpec;
    size?: number;
    offset?: OffsetSpec;
    glyph_offset?: OffsetSpec;
    builtin_box_drawing?: boolean;
  };
  colors?: {
    primary?: {
      background?: string;
      foreground?: string;
      dim_foreground?: string;
      bright_foreground?: string;
    };
    cursor?: {
      text?: string;
      cursor?: string;
    };
    vi_mode_cursor?: {
      text?: string;
      cursor?: string;
    };
    search?: {
      matches?: ColorPair;
      focused_match?: ColorPair;
    };
    hints?: {
      start?: ColorPair;
      end?: ColorPair;
    };
    line_indicator?: ColorPair;
    footer_bar?: ColorPair;
    selection?: {
      text?: string;
      background?: string;
    };
    normal?: AnsiColors;
    bright?: AnsiColors;
    dim?: AnsiColors;
    indexed_colors?: IndexedColor[];
    transparent_background_colors?: boolean;
    draw_bold_text_with_bright_colors?: boolean;
  };
  bell?: {
    animation?:
      | 'Ease'
      | 'EaseOut'
      | 'EaseOutSine'
      | 'EaseOutQuad'
      | 'EaseOutCubic'
      | 'EaseOutQuart'
      | 'EaseOutQuint'
      | 'EaseOutExpo'
      | 'EaseOutCirc'
      | 'Linear';
    duration?: number;
    color?: string;
    command?: string | ProgramArgs;
  };
  selection?: {
    semantic_escape_chars?: string;
    save_to_clipboard?: boolean;
  };
  cursor?: {
    style?: CursorStyle;
    vi_mode_style?: CursorStyle;
    blink_interval?: number;
    blink_timeout?: number;
    unfocused_hollow?: boolean;
    thickness?: number;
  };
  terminal?: {
    shell?: string | ProgramArgs;
    osc52?: 'Disabled' | 'OnlyCopy' | 'OnlyPaste' | 'CopyPaste';
  };
  mouse?: {
    hide_when_typing?: boolean;
    bindings?: MouseBinding[];
  };
  hints?: {
    alphabet?: string;
    enabled?: HintRule[];
  };
  keyboard?: {
    bindings?: KeyBinding[];
  };
  debug?: {
    render_timer?: boolean;
    persistent_logging?: boolean;
    log_level?: 'Off' | 'Error' | 'Warn' | 'Info' | 'Debug' | 'Trace';
    print_events?: boolean;
    highlight_damage?: boolean;
    prefer_egl?: boolean;
  };
}
