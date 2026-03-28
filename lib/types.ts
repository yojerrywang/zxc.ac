export interface Tool {
  id: string;
  name: string;
  description: string;
  category: Category;
  brewName?: string;
  brewCask?: boolean;
  command?: string; // raw shell command if not a brew install
  tags: string[];
}

export type Category =
  | "shell"
  | "terminal"
  | "languages"
  | "packages"
  | "editors"
  | "browsers"
  | "git"
  | "containers"
  | "databases"
  | "ai"
  | "utilities"
  | "fonts"
  | "macos";

export interface Profile {
  id: string;
  name: string;
  description: string;
  selections: string[]; // tool IDs
  extras: string; // free-text for AI to interpret
  createdAt: number;
  updatedAt: number;
}

export type Preset = "minimal" | "webdev" | "fullstack" | "datascience" | "design";

export interface GenerateRequest {
  selections: string[];
  extras: string;
  preset?: Preset;
}

export interface GenerateResult {
  script: string;
  summary: string[];
}
