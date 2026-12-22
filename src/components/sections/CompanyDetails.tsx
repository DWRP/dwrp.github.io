"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STACK_GROUPS, type StackGroupId } from "@/lib/career";

type CompanyDetailsProps = {
  name: string;
  employerAt: string;
  description: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  stack: Record<StackGroupId, readonly string[]>;
  labels: {
    details: string;
    close: string;
    groups: Record<StackGroupId, string>;
  };
};

export function CompanyDetails({
  name,
  employerAt,
  description,
  logo,
  logoWidth,
  logoHeight,
  stack,
  labels,
}: CompanyDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const open = () => {
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
    triggerRef.current?.focus();
  };

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        className="mt-4 w-full sm:w-auto"
        onClick={open}
      >
        {labels.details}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="company-dialog m-auto w-[min(100%-2rem,36rem)] rounded-xl border border-border bg-card p-0 text-card-foreground shadow-xl"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onClose={() => triggerRef.current?.focus()}
      >
        <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-md bg-white px-2">
              <Image
                src={logo}
                alt=""
                width={logoWidth}
                height={logoHeight}
                className="max-h-10 w-auto max-w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 id={titleId} className="font-display text-xl font-bold">
                {name}
              </h3>
              <p className="text-sm text-muted-foreground/70">{employerAt}</p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={labels.close}
            onClick={close}
          >
            <X className="h-4 w-4" aria-hidden />
          </Button>
        </div>
        <div className="max-h-[min(70vh,32rem)] space-y-5 overflow-y-auto px-5 py-4">
          <p className="text-pretty text-sm text-muted-foreground">{description}</p>
          {STACK_GROUPS.map((group) => {
            const items = stack[group];
            if (!items.length) return null;
            return (
              <div key={group}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {labels.groups[group]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs" translate="no">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
