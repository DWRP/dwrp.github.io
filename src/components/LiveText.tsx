"use client";

import {
  fillTemplate,
  getCopyrightYear,
  getYearsOfExperience,
} from "@/lib/career";

function LiveTemplate({
  template,
  resolve,
}: {
  template: string;
  resolve: () => Record<string, string | number>;
}) {
  return (
    <span suppressHydrationWarning>
      {fillTemplate(template, resolve())}
    </span>
  );
}

export function YearsText({ template }: { template: string }) {
  return (
    <LiveTemplate
      template={template}
      resolve={() => ({ years: getYearsOfExperience() })}
    />
  );
}

export function YearText({ template }: { template: string }) {
  return (
    <LiveTemplate
      template={template}
      resolve={() => ({ year: getCopyrightYear() })}
    />
  );
}
