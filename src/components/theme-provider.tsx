"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

function ThemeProvider({ ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props} />;
}

export { ThemeProvider };
