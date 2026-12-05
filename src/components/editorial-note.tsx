import Link from "next/link";

type EditorialNoteProps = {
  reviewedDate: string;
};

export function EditorialNote({ reviewedDate }: EditorialNoteProps) {
  return (
    <section
      className="rounded-2xl border bg-muted/40 p-5 space-y-3"
      aria-label="Editorial transparency"
    >
      <h2 className="text-base font-semibold">Editorial transparency</h2>
      <p className="text-sm text-muted-foreground">
        Maintained with the open-source MDViewer project. Examples describe
        supported workflows and their limitations. Please report errors through
        the Contact page or the project repository.
      </p>
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <span>Last reviewed: {reviewedDate}</span>
        <span>•</span>
        <Link href="/about" className="text-primary hover:underline">
          About the author and team
        </Link>
      </div>
    </section>
  );
}
