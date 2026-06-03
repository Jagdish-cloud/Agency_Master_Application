import { AlertCircle } from "lucide-react";

import { ApiError } from "@/types/api";

type ErrorAlertProps = {
  error: unknown;
  className?: string;
};

export function ErrorAlert({ error, className }: ErrorAlertProps) {
  if (!error) return null;

  let message = "Something went wrong.";
  let details: string[] = [];

  if (error instanceof ApiError) {
    message = error.message;
    if (error.errors?.length) {
      details = error.errors.map((e) => `${e.path}: ${e.message}`);
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div
      className={`rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive ${className ?? ""}`}
      role="alert"
    >
      <div className="flex items-start gap-2">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-medium">{message}</p>
          {details.length > 0 ? (
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
              {details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
