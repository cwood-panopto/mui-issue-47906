import * as React from "react";
import { ReactNode } from "react";

export const metadata = {
  title: "MUI Issue 47906 Repro",
  description: "https://github.com/mui/material-ui/issues/47906",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
