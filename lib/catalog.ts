import type { Tool } from "./types";

export const catalog: Tool[] = [
  // --- Shell ---
  { id: "oh-my-zsh", name: "Oh My Zsh", description: "Zsh framework with plugins & themes", category: "shell", command: 'sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended', tags: ["zsh", "shell"] },
  { id: "starship", name: "Starship", description: "Cross-shell prompt", category: "shell", brewName: "starship", tags: ["prompt", "shell"] },
  { id: "zsh-autosuggestions", name: "zsh-autosuggestions", description: "Fish-like autosuggestions for zsh", category: "shell", brewName: "zsh-autosuggestions", tags: ["zsh", "plugin"] },
  { id: "zsh-syntax-highlighting", name: "zsh-syntax-highlighting", description: "Syntax highlighting for zsh", category: "shell", brewName: "zsh-syntax-highlighting", tags: ["zsh", "plugin"] },

  // --- Terminal ---
  { id: "iterm2", name: "iTerm2", description: "Terminal replacement for macOS", category: "terminal", brewName: "iterm2", brewCask: true, tags: ["terminal"] },
  { id: "warp", name: "Warp", description: "AI-powered terminal", category: "terminal", brewName: "warp", brewCask: true, tags: ["terminal", "ai"] },
  { id: "tmux", name: "tmux", description: "Terminal multiplexer", category: "terminal", brewName: "tmux", tags: ["terminal", "multiplexer"] },
  { id: "ghostty", name: "Ghostty", description: "Fast GPU-accelerated terminal", category: "terminal", brewName: "ghostty", brewCask: true, tags: ["terminal"] },

  // --- Languages ---
  { id: "nvm", name: "nvm", description: "Node version manager", category: "languages", command: 'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash && source ~/.nvm/nvm.sh && nvm install --lts', tags: ["node", "javascript"] },
  { id: "pyenv", name: "pyenv", description: "Python version manager", category: "languages", brewName: "pyenv", tags: ["python"] },
  { id: "rbenv", name: "rbenv", description: "Ruby version manager", category: "languages", brewName: "rbenv", tags: ["ruby"] },
  { id: "go", name: "Go", description: "Go programming language", category: "languages", brewName: "go", tags: ["golang"] },
  { id: "rust", name: "Rust", description: "Rust via rustup", category: "languages", command: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y", tags: ["rust"] },
  { id: "deno", name: "Deno", description: "Deno runtime", category: "languages", brewName: "deno", tags: ["typescript", "javascript"] },
  { id: "bun", name: "Bun", description: "Fast JS runtime & toolkit", category: "languages", brewName: "oven-sh/bun/bun", tags: ["javascript", "typescript"] },
  { id: "java", name: "Java (Temurin)", description: "OpenJDK via Adoptium", category: "languages", brewName: "temurin", brewCask: true, tags: ["java", "jvm"] },

  // --- Package managers ---
  { id: "pnpm", name: "pnpm", description: "Fast, disk space efficient npm", category: "packages", brewName: "pnpm", tags: ["node", "packages"] },
  { id: "yarn", name: "Yarn", description: "Alternative npm client", category: "packages", command: "corepack enable && corepack prepare yarn@stable --activate", tags: ["node", "packages"] },
  { id: "pipx", name: "pipx", description: "Install Python CLI tools in isolation", category: "packages", brewName: "pipx", tags: ["python", "packages"] },
  { id: "uv", name: "uv", description: "Fast Python package manager", category: "packages", brewName: "uv", tags: ["python", "packages"] },

  // --- Editors ---
  { id: "vscode", name: "VS Code", description: "Visual Studio Code", category: "editors", brewName: "visual-studio-code", brewCask: true, tags: ["editor", "ide"] },
  { id: "cursor", name: "Cursor", description: "AI-first code editor", category: "editors", brewName: "cursor", brewCask: true, tags: ["editor", "ai"] },
  { id: "zed", name: "Zed", description: "High-performance code editor", category: "editors", brewName: "zed", brewCask: true, tags: ["editor"] },
  { id: "neovim", name: "Neovim", description: "Hyperextensible vim-based editor", category: "editors", brewName: "neovim", tags: ["editor", "vim"] },
  { id: "sublime", name: "Sublime Text", description: "Fast, sophisticated text editor", category: "editors", brewName: "sublime-text", brewCask: true, tags: ["editor"] },

  // --- Browsers ---
  { id: "chrome", name: "Google Chrome", description: "Chrome browser", category: "browsers", brewName: "google-chrome", brewCask: true, tags: ["browser"] },
  { id: "firefox", name: "Firefox", description: "Firefox browser", category: "browsers", brewName: "firefox", brewCask: true, tags: ["browser"] },
  { id: "arc", name: "Arc", description: "Arc browser", category: "browsers", brewName: "arc", brewCask: true, tags: ["browser"] },

  // --- Git ---
  { id: "gh", name: "GitHub CLI", description: "GitHub on the command line", category: "git", brewName: "gh", tags: ["github", "cli"] },
  { id: "lazygit", name: "lazygit", description: "Terminal UI for git", category: "git", brewName: "lazygit", tags: ["git", "tui"] },
  { id: "delta", name: "delta", description: "Beautiful git diffs", category: "git", brewName: "git-delta", tags: ["git", "diff"] },
  { id: "git-lfs", name: "Git LFS", description: "Large file storage for git", category: "git", brewName: "git-lfs", tags: ["git"] },

  // --- Containers ---
  { id: "docker", name: "Docker Desktop", description: "Container runtime", category: "containers", brewName: "docker", brewCask: true, tags: ["docker", "containers"] },
  { id: "orbstack", name: "OrbStack", description: "Fast Docker & Linux on Mac", category: "containers", brewName: "orbstack", brewCask: true, tags: ["docker", "containers", "linux"] },
  { id: "kubectl", name: "kubectl", description: "Kubernetes CLI", category: "containers", brewName: "kubectl", tags: ["kubernetes"] },

  // --- Databases ---
  { id: "postgresql", name: "PostgreSQL", description: "Postgres database", category: "databases", brewName: "postgresql@16", tags: ["database", "sql"] },
  { id: "redis", name: "Redis", description: "In-memory data store", category: "databases", brewName: "redis", tags: ["database", "cache"] },
  { id: "sqlite", name: "SQLite", description: "Embedded SQL database", category: "databases", brewName: "sqlite", tags: ["database", "sql"] },
  { id: "tableplus", name: "TablePlus", description: "Database GUI", category: "databases", brewName: "tableplus", brewCask: true, tags: ["database", "gui"] },

  // --- AI ---
  { id: "claude-code", name: "Claude Code", description: "Anthropic CLI for Claude", category: "ai", command: "npm install -g @anthropic-ai/claude-code", tags: ["ai", "cli", "claude"] },
  { id: "ollama", name: "Ollama", description: "Run LLMs locally", category: "ai", brewName: "ollama", tags: ["ai", "llm", "local"] },
  { id: "aider", name: "Aider", description: "AI pair programming in terminal", category: "ai", command: "pipx install aider-chat", tags: ["ai", "coding"] },

  // --- Utilities ---
  { id: "ripgrep", name: "ripgrep", description: "Fast recursive search (rg)", category: "utilities", brewName: "ripgrep", tags: ["search", "cli"] },
  { id: "fd", name: "fd", description: "Fast find alternative", category: "utilities", brewName: "fd", tags: ["search", "cli"] },
  { id: "fzf", name: "fzf", description: "Fuzzy finder", category: "utilities", brewName: "fzf", tags: ["search", "cli"] },
  { id: "bat", name: "bat", description: "Cat with syntax highlighting", category: "utilities", brewName: "bat", tags: ["cli"] },
  { id: "eza", name: "eza", description: "Modern ls replacement", category: "utilities", brewName: "eza", tags: ["cli"] },
  { id: "jq", name: "jq", description: "JSON processor", category: "utilities", brewName: "jq", tags: ["json", "cli"] },
  { id: "htop", name: "htop", description: "Interactive process viewer", category: "utilities", brewName: "htop", tags: ["monitoring", "cli"] },
  { id: "tree", name: "tree", description: "Directory tree viewer", category: "utilities", brewName: "tree", tags: ["cli"] },
  { id: "wget", name: "wget", description: "Internet file retriever", category: "utilities", brewName: "wget", tags: ["cli", "network"] },
  { id: "yt-dlp", name: "yt-dlp", description: "Video downloader", category: "utilities", brewName: "yt-dlp", tags: ["video", "cli"] },
  { id: "ffmpeg", name: "ffmpeg", description: "Audio/video swiss army knife", category: "utilities", brewName: "ffmpeg", tags: ["video", "audio", "cli"] },
  { id: "imagemagick", name: "ImageMagick", description: "Image manipulation CLI", category: "utilities", brewName: "imagemagick", tags: ["image", "cli"] },
  { id: "raycast", name: "Raycast", description: "Spotlight replacement with extensions", category: "utilities", brewName: "raycast", brewCask: true, tags: ["productivity", "launcher"] },
  { id: "1password", name: "1Password", description: "Password manager", category: "utilities", brewName: "1password", brewCask: true, tags: ["security", "passwords"] },

  // --- Fonts ---
  { id: "font-fira-code", name: "Fira Code", description: "Monospace font with ligatures", category: "fonts", brewName: "font-fira-code-nerd-font", brewCask: true, tags: ["font", "coding"] },
  { id: "font-jetbrains", name: "JetBrains Mono", description: "JetBrains monospace font", category: "fonts", brewName: "font-jetbrains-mono-nerd-font", brewCask: true, tags: ["font", "coding"] },
  { id: "font-hack", name: "Hack", description: "Hack monospace font", category: "fonts", brewName: "font-hack-nerd-font", brewCask: true, tags: ["font", "coding"] },
  { id: "font-meslo", name: "Meslo", description: "Meslo nerd font (Starship/p10k)", category: "fonts", brewName: "font-meslo-lg-nerd-font", brewCask: true, tags: ["font", "coding"] },

  // --- macOS ---
  { id: "rectangle", name: "Rectangle", description: "Window management via keyboard", category: "macos", brewName: "rectangle", brewCask: true, tags: ["macos", "windows"] },
  { id: "hidden-bar", name: "Hidden Bar", description: "Hide menu bar items", category: "macos", brewName: "hiddenbar", brewCask: true, tags: ["macos", "menubar"] },
  { id: "alt-tab", name: "AltTab", description: "Windows-style alt-tab", category: "macos", brewName: "alt-tab", brewCask: true, tags: ["macos", "windows"] },
  { id: "stats", name: "Stats", description: "System monitor in menu bar", category: "macos", brewName: "stats", brewCask: true, tags: ["macos", "monitoring"] },
  { id: "karabiner", name: "Karabiner-Elements", description: "Keyboard customizer", category: "macos", brewName: "karabiner-elements", brewCask: true, tags: ["macos", "keyboard"] },
];

export const categories: { id: string; label: string }[] = [
  { id: "shell", label: "Shell" },
  { id: "terminal", label: "Terminal" },
  { id: "languages", label: "Languages" },
  { id: "packages", label: "Package Managers" },
  { id: "editors", label: "Editors" },
  { id: "browsers", label: "Browsers" },
  { id: "git", label: "Git" },
  { id: "containers", label: "Containers" },
  { id: "databases", label: "Databases" },
  { id: "ai", label: "AI Tools" },
  { id: "utilities", label: "Utilities" },
  { id: "fonts", label: "Fonts" },
  { id: "macos", label: "macOS" },
];

export const presets: Record<string, string[]> = {
  minimal: [
    "oh-my-zsh", "starship", "nvm", "gh", "ripgrep", "fzf", "bat", "jq",
    "font-meslo", "rectangle",
  ],
  webdev: [
    "oh-my-zsh", "starship", "zsh-autosuggestions", "zsh-syntax-highlighting",
    "ghostty", "nvm", "pnpm", "bun", "vscode", "cursor",
    "chrome", "gh", "lazygit", "delta", "docker",
    "postgresql", "redis", "claude-code",
    "ripgrep", "fd", "fzf", "bat", "eza", "jq",
    "font-fira-code", "font-meslo", "rectangle", "raycast",
  ],
  fullstack: [
    "oh-my-zsh", "starship", "zsh-autosuggestions", "zsh-syntax-highlighting",
    "ghostty", "tmux", "nvm", "pnpm", "bun", "pyenv", "go", "rust",
    "vscode", "cursor", "neovim",
    "chrome", "firefox", "gh", "lazygit", "delta", "git-lfs",
    "orbstack", "kubectl",
    "postgresql", "redis", "sqlite", "tableplus",
    "claude-code", "ollama", "aider",
    "ripgrep", "fd", "fzf", "bat", "eza", "jq", "htop", "wget", "yt-dlp", "ffmpeg",
    "font-fira-code", "font-jetbrains", "font-meslo",
    "rectangle", "raycast", "stats", "karabiner",
  ],
  datascience: [
    "oh-my-zsh", "starship", "pyenv", "uv", "pipx",
    "vscode", "cursor", "gh",
    "postgresql", "sqlite", "tableplus",
    "claude-code", "ollama",
    "ripgrep", "fzf", "jq", "bat",
    "font-jetbrains", "rectangle",
  ],
  design: [
    "oh-my-zsh", "starship", "nvm", "pnpm",
    "vscode", "cursor", "chrome", "arc", "firefox",
    "gh", "docker",
    "claude-code",
    "ripgrep", "fzf", "jq", "imagemagick", "ffmpeg",
    "font-fira-code", "font-jetbrains",
    "rectangle", "raycast", "hidden-bar",
  ],
};
