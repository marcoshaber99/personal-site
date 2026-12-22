import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/content";
import { Section } from "./section";

export default function Projects() {
  return (
    <Section id="work" label="Work">
      <ul className="-mt-5 divide-y divide-border">
        {projects.map((project) => (
          <li key={project.title} className="py-5">
            <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 sm:grid-cols-[auto_1fr_auto]">
              <h3 className="text-base font-medium leading-6 text-foreground">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 decoration-foreground/50 underline-offset-4 hover:underline"
                  >
                    {project.title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-muted-foreground"
                    />
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <span className="col-start-2 row-start-1 text-sm tabular-nums text-muted-foreground sm:col-start-3">
                {project.date}
              </span>
              <p className="col-span-2 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-x-3">
                <span>{project.category}</span>
                {project.github && (
                  <>
                    <span aria-hidden="true">·</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link hover:text-foreground"
                    >
                      Source
                    </a>
                  </>
                )}
                {project.writeup && (
                  <>
                    <span aria-hidden="true">·</span>
                    <Link href={project.writeup} className="link hover:text-foreground">
                      Write-up
                    </Link>
                  </>
                )}
              </p>
            </div>
            <p className="mt-2 text-[15px] leading-7 text-foreground/80">
              {project.description}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {project.stack}
            </p>
            {project.status && (
              <p className="mt-2 text-[15px] leading-7 text-foreground/80">
                {project.status}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
