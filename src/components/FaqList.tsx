import { Link } from "react-router-dom";

import type { PublicFaq } from "@/data/publicContent";

export function FaqList({ faqs }: { faqs: readonly PublicFaq[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details key={faq.question} className="group rounded-xl border border-border bg-card p-5 sm:p-6">
          <summary className="cursor-pointer list-none pr-8 text-lg font-bold text-foreground marker:hidden">
            {faq.question}
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p>
          {faq.links && faq.links.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {faq.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="font-semibold text-primary hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </details>
      ))}
    </div>
  );
}
