import * as React from "react"
import { CheckIcon, CopyIcon, ExternalLinkIcon } from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/language-context"
import { CONTACT_CHANNELS, PROFILE, UI_COPY } from "@/data/profile"

export function ContactPage() {
  const { t } = useLanguage()
  const [copied, setCopied] = React.useState(false)
  const copy = UI_COPY.contactPage

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      toast.success(t(UI_COPY.toasts.emailCopied))
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      toast.error(t(UI_COPY.toasts.emailCopyFailed))
    }
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {t(copy.title)}
          </h1>
          <p className="text-sm text-muted-foreground">{t(copy.subtitle)}</p>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border bg-card">
          {CONTACT_CHANNELS.map((channel) => {
            const Icon = channel.icon
            return (
              <div
                key={channel.id}
                className="group/row flex flex-col gap-3 p-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover/row:bg-brand-soft group-hover/row:text-brand">
                    <Icon className="size-4" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h2 className="text-sm font-semibold text-foreground">
                      {t(channel.label)}
                    </h2>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t(channel.description)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:justify-end">
                  <span
                    className={cn(
                      "text-xs text-foreground",
                      channel.isMonoValue && "font-mono"
                    )}
                  >
                    {channel.value}
                  </span>

                  {channel.copyable ? (
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyEmail}
                      >
                        {copied ? (
                          <CheckIcon data-icon="inline-start" />
                        ) : (
                          <CopyIcon data-icon="inline-start" />
                        )}
                        {copied ? t(copy.copied) : t(copy.copyEmail)}
                      </Button>
                      <Button size="sm" asChild>
                        <a href={channel.href}>{t(copy.sendEmail)}</a>
                      </Button>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noreferrer" : undefined}
                      >
                        {t(copy.openLink)}
                        <ExternalLinkIcon data-icon="inline-end" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Separator />
        <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{t(copy.workingContextLine)}</span>
          <span>{t(UI_COPY.footer)}</span>
        </footer>
      </div>
    </div>
  )
}
