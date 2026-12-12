import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-leaf-100 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-leaf-500 hover:shadow-md active:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-leaf-500"
    >
      <span className="flex flex-col">
        <span className="font-semibold">{link.title}</span>
        {link.description && (
          <span className="text-xs text-neutral-500 dark:text-neutral-400">{link.description}</span>
        )}
      </span>
      <span
        aria-hidden
        className="text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-leaf-600 dark:group-hover:text-leaf-500"
      >
        →
      </span>
    </a>
  );
}
