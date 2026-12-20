import { useState } from "react"
import { toast } from "sonner"

import { StatusBadge } from "../registry/t128n/status-badge"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Toaster } from "@/components/ui/sonner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const posts = [
  ["Hyperpersonal apps", "Dec 14, 2026"],
  ["Standards people actually follow", "Nov 2, 2026"],
  ["A start page that stays local", "Sep 18, 2026"],
]

const packages = [
  {
    name: "astro",
    version: "7.4.14",
    size: "2.1 MB",
    status: "success",
    label: "Up to date",
  },
  {
    name: "svelte",
    version: "5.41.0",
    size: "612 kB",
    status: "warning",
    label: "Update",
  },
  {
    name: "liquidjs",
    version: "10.29.0",
    size: "188 kB",
    status: "neutral",
    label: "Unused",
  },
] as const

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-16">
      <h2 className="mb-4 text-sm font-medium text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Site() {
  return (
    <div className="max-w-xl rounded-xl border p-6">
      <div className="font-semibold tracking-tight">t128n</div>
      <p className="my-6 text-base/relaxed text-foreground/80">
        Technical Product Owner and Software Engineer in the automotive
        industry. Building data and software systems, defining technical
        standards.
      </p>
      <div className="mb-1 text-sm font-medium text-muted-foreground">
        Writing
      </div>
      <ul>
        {posts.map(([title, date]) => (
          <li
            key={title}
            className="flex justify-between gap-4 border-b py-2 text-sm"
          >
            <a href="#reading" className="font-medium">
              {title}
            </a>
            <time className="text-muted-foreground">{date}</time>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted-foreground">
        GitHub · Bluesky · Email · RSS
      </p>
    </div>
  )
}

function App() {
  const [query, setQuery] = useState("")
  const rows = packages.filter((p) =>
    p.name.includes(query.trim().toLowerCase())
  )

  return (
    <div className="grid overflow-hidden rounded-xl border md:grid-cols-[160px_1fr]">
      <aside className="hidden flex-col gap-0.5 border-r bg-muted/40 p-2 text-sm md:flex">
        <code className="px-2 pt-1 pb-3 text-xs text-muted-foreground">
          packy
        </code>
        {["Projects", "Packages", "Bundles", "Settings"].map((item) => (
          <a
            key={item}
            href="#"
            className={
              item === "Packages"
                ? "rounded-md bg-muted px-2 py-1.5 text-foreground"
                : "rounded-md px-2 py-1.5 text-muted-foreground hover:text-foreground"
            }
          >
            {item}
          </a>
        ))}
      </aside>
      <main className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Packages</h3>
          <Kbd>⌘K</Kbd>
        </div>
        <div className="my-3 flex flex-wrap gap-2">
          <Input
            className="min-w-40 flex-1"
            placeholder="Filter packages"
            aria-label="Filter packages"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button variant="outline">Import</Button>
          <Button
            onClick={() =>
              toast("Bundle built in 1.4 s", {
                action: { label: "Undo", onClick: () => {} },
              })
            }
          >
            Bundle
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              {["package", "version", "size", "status"].map((h) => (
                <TableHead
                  key={h}
                  className="font-mono text-xs font-normal text-muted-foreground"
                >
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((p) => (
              <TableRow key={p.name}>
                <TableCell>{p.name}</TableCell>
                <TableCell className="font-mono text-xs">{p.version}</TableCell>
                <TableCell className="font-mono text-xs">{p.size}</TableCell>
                <TableCell>
                  <StatusBadge status={p.status}>{p.label}</StatusBadge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </div>
  )
}

function Components() {
  return (
    <div className="grid gap-6 rounded-xl border p-6 sm:grid-cols-[120px_1fr] sm:items-center">
      <span className="text-sm text-muted-foreground">Buttons</span>
      <div className="flex flex-wrap gap-2">
        <Button>Bundle</Button>
        <Button variant="outline">Import</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <span className="text-sm text-muted-foreground">Input, select</span>
      <div className="flex flex-wrap gap-2">
        <Input
          className="w-56"
          placeholder="Filter packages"
          aria-label="Example input"
        />
        <Select
          defaultValue="production"
          items={[
            { value: "production", label: "Production" },
            { value: "preview", label: "Preview" },
          ]}
        >
          <SelectTrigger className="w-40" aria-label="Environment">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="production">Production</SelectItem>
            <SelectItem value="preview">Preview</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <span className="text-sm text-muted-foreground">Check, switch</span>
      <div className="flex flex-wrap items-center gap-5">
        <Label>
          <Checkbox defaultChecked /> Minify
        </Label>
        <Label>
          <Checkbox /> Source maps
        </Label>
        <Label>
          <Switch defaultChecked /> Watch
        </Label>
      </div>
      <span className="text-sm text-muted-foreground">Tabs</span>
      <Tabs defaultValue="packages">
        <TabsList>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="bundles">Bundles</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
      </Tabs>
      <span className="text-sm text-muted-foreground">Status</span>
      <div className="flex flex-wrap gap-2">
        <StatusBadge status="success">Up to date</StatusBadge>
        <StatusBadge status="warning">Update</StatusBadge>
        <StatusBadge status="error">Failed</StatusBadge>
        <StatusBadge status="neutral">Unused</StatusBadge>
      </div>
      <span className="text-sm text-muted-foreground">Card</span>
      <Card className="max-w-xs">
        <CardHeader>
          <CardTitle>tiles</CardTitle>
          <CardDescription>
            A local-first start page for the links you keep close.
          </CardDescription>
        </CardHeader>
      </Card>
      <span className="text-sm text-muted-foreground">Toast</span>
      <div>
        <Button
          variant="outline"
          onClick={() => toast("Bundle built in 1.4 s")}
        >
          Show toast
        </Button>
      </div>
    </div>
  )
}

function Reading() {
  return (
    <article className="max-w-2xl rounded-xl border px-6 py-10">
      <a href="#" className="text-sm text-muted-foreground">
        ← Writing
      </a>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Hyperpersonal apps
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Software made for an audience of one, and why it is finally cheap enough
        to build.
      </p>
      <p className="mt-4 border-b pb-5 text-sm text-muted-foreground">
        Dec 14, 2026 · 6 min read
      </p>
      <div className="mt-7 space-y-5 text-[16.5px]/7">
        <p>
          For most of the history of software, an app needed an audience to
          justify its cost. A tool for one person was a script, a spreadsheet,
          or a{" "}
          <a
            href="#"
            className="underline decoration-border underline-offset-4"
          >
            bookmarklet
          </a>{" "}
          at best.
        </p>
        <h2 className="pt-4 text-xl font-semibold tracking-tight">
          What changes
        </h2>
        <blockquote className="border-l-2 border-foreground pl-4 text-foreground/80">
          The best software I use this year has exactly one user.
        </blockquote>
        <p>
          A start page like{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">tiles</code>{" "}
          is the smallest version of this.
        </p>
        <pre className="overflow-x-auto rounded-xl border bg-muted/50 p-4 text-sm/6">
          {`export const links = [\n  { title: "Inbox", url: "https://mail.example.com" },\n]`}
        </pre>
      </div>
    </article>
  )
}

export default function Specimen() {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            t128n design
          </h1>
          <p className="mt-1 text-muted-foreground">
            Stock shadcn/ui with the t128n theme. Install with{" "}
            <code className="text-sm">shadcn add @t128n/t128n</code>.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setTheme(dark ? "light" : "dark")}
        >
          {dark ? "Light" : "Dark"}
        </Button>
      </header>
      <Section title="Site">
        <Site />
      </Section>
      <Section title="App">
        <App />
      </Section>
      <Section title="Components">
        <Components />
      </Section>
      <Section title="Reading">
        <div id="reading">
          <Reading />
        </div>
      </Section>
      <Toaster theme={dark ? "dark" : "light"} />
    </div>
  )
}
